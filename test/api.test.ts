import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

// Precisa ser definido antes do import do servidor: a política de raízes é lida uma vez, na
// carga do módulo.
process.env.DRIFT_ALLOWED_ROOTS = "test/fixtures";
process.env.DRIFT_API_TOKEN = "token-de-teste";
process.env.LOG_LEVEL = "error";
// Limites altos aqui: este arquivo verifica o comportamento das rotas, não o rate limiting.
// O 429 é exercitado em test/apiRateLimit.test.ts, que roda em um registro de módulos próprio.
process.env.DRIFT_RATE_LIMIT_CAPACITY = "10000";
process.env.DRIFT_SCAN_RATE_LIMIT_CAPACITY = "10000";

const { app } = await import("../src/api/server.js");

let server: Server;
let baseUrl: string;

const auth = { authorization: "Bearer token-de-teste" };
const jsonAuth = { ...auth, "content-type": "application/json" };

beforeAll(async () => {
  await new Promise<void>((resolve) => {
    server = app.listen(0, resolve);
  });
  baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});

afterAll(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((err) => (err ? reject(err) : resolve()));
  });
});

const call = (path: string, init: RequestInit = {}) => fetch(`${baseUrl}${path}`, init);

/** `Response.json()` devolve `any`; este wrapper devolve `unknown`, que precisa ser narrowado. */
function readJson(res: Response): Promise<unknown> {
  return res.json() as Promise<unknown>;
}

describe("GET /health", () => {
  it("responde sem autenticação e informa o estado da fila", async () => {
    const res = await call("/health");
    expect(res.status).toBe(200);
    const body = (await readJson(res)) as { status: string; fila: { pendentes: number; executando: number } };
    expect(body.status).toBe("ok");
    expect(body.fila).toEqual({ pendentes: expect.any(Number) as number, executando: expect.any(Number) as number });
  });
});

describe("autenticação", () => {
  it("recusa requisição sem token", async () => {
    const res = await call("/scans");
    expect(res.status).toBe(401);
    expect(res.headers.get("content-type")).toContain("application/problem+json");
    await expect(res.json()).resolves.toMatchObject({ title: "nao-autenticado", status: 401 });
  });

  it("recusa token incorreto", async () => {
    const res = await call("/scans", { headers: { authorization: "Bearer errado" } });
    expect(res.status).toBe(401);
  });

  it("recusa esquema que não seja Bearer", async () => {
    const res = await call("/scans", { headers: { authorization: "Basic token-de-teste" } });
    expect(res.status).toBe(401);
  });
});

describe("cabeçalhos de segurança e correlação", () => {
  it("define os cabeçalhos de segurança em toda resposta", async () => {
    const res = await call("/health");
    expect(res.headers.get("x-content-type-options")).toBe("nosniff");
    expect(res.headers.get("x-frame-options")).toBe("DENY");
    expect(res.headers.get("content-security-policy")).toContain("default-src 'none'");
    expect(res.headers.get("x-powered-by")).toBeNull();
  });

  it("devolve um X-Request-Id gerado quando o cliente não envia um", async () => {
    const res = await call("/health");
    expect(res.headers.get("x-request-id")).toMatch(/^[0-9a-f-]{36}$/);
  });

  it("ecoa o X-Request-Id do cliente quando ele é válido", async () => {
    const res = await call("/health", { headers: { "x-request-id": "trace-123" } });
    expect(res.headers.get("x-request-id")).toBe("trace-123");
  });

  it("rejeita X-Request-Id malformado e gera um próprio", async () => {
    const res = await call("/health", { headers: { "x-request-id": "quebra\tlinha e espaços" } });
    expect(res.headers.get("x-request-id")).toMatch(/^[0-9a-f-]{36}$/);
  });
});

describe("POST /scans — validação e política de diretórios", () => {
  it("recusa corpo sem codeDir/docsDir", async () => {
    const res = await call("/scans", { method: "POST", headers: jsonAuth, body: "{}" });
    expect(res.status).toBe(400);
    await expect(res.json()).resolves.toMatchObject({ title: "requisicao-invalida" });
  });

  it("recusa diretório fora das raízes permitidas", async () => {
    const res = await call("/scans", {
      method: "POST",
      headers: jsonAuth,
      body: JSON.stringify({ codeDir: "/etc", docsDir: "/etc" }),
    });
    expect(res.status).toBe(403);
    await expect(res.json()).resolves.toMatchObject({ title: "diretorio-nao-permitido" });
  });

  it("recusa travessia de caminho com ../", async () => {
    const res = await call("/scans", {
      method: "POST",
      headers: jsonAuth,
      body: JSON.stringify({ codeDir: "test/fixtures/../../src", docsDir: "test/fixtures/docs" }),
    });
    expect(res.status).toBe(403);
  });

  it("aceita diretório permitido com 202 e Location do job", async () => {
    const res = await call("/scans", {
      method: "POST",
      headers: jsonAuth,
      body: JSON.stringify({ codeDir: "test/fixtures/code", docsDir: "test/fixtures/docs" }),
    });

    expect(res.status).toBe(202);
    const body = (await res.json()) as { jobId: string; status: string };
    expect(body.jobId).toMatch(/^[0-9a-f-]{36}$/);
    expect(res.headers.get("location")).toBe(`/scans/jobs/${body.jobId}`);
  });
});

describe("GET /scans/jobs/:id", () => {
  it("responde 404 para job inexistente", async () => {
    const res = await call("/scans/jobs/00000000-0000-0000-0000-000000000000", { headers: auth });
    expect(res.status).toBe(404);
    await expect(res.json()).resolves.toMatchObject({ title: "job-nao-encontrado" });
  });

  it("não vaza detalhe interno quando o job falha (sem banco disponível)", async () => {
    const submit = await call("/scans", {
      method: "POST",
      headers: jsonAuth,
      body: JSON.stringify({ codeDir: "test/fixtures/code", docsDir: "test/fixtures/docs" }),
    });
    const { jobId } = (await submit.json()) as { jobId: string };

    // Aguarda o job sair do estado em andamento.
    let body: { status: string; detail?: string } = { status: "pendente" };
    for (let tentativa = 0; tentativa < 60; tentativa++) {
      const res = await call(`/scans/jobs/${jobId}`, { headers: auth });
      body = (await res.json()) as { status: string; detail?: string };
      if (res.status !== 200 || body.status === "concluido") break;
      await new Promise((resolve) => setTimeout(resolve, 50));
    }

    if (body.detail !== undefined) {
      expect(body.detail).not.toMatch(/postgres|password|ECONNREFUSED|DATABASE_URL/i);
    }
  });
});

describe("validação de parâmetros", () => {
  it.each(["-5", "0", "abc", "9999"])("recusa limit inválido: %s", async (limit) => {
    const res = await call(`/scans?limit=${limit}`, { headers: auth });
    expect(res.status).toBe(400);
    await expect(res.json()).resolves.toMatchObject({ title: "parametro-invalido" });
  });

  it("recusa id de scan não numérico", async () => {
    const res = await call("/scans/abc", { headers: auth });
    expect(res.status).toBe(400);
  });
});

describe("rotas desconhecidas", () => {
  it("responde 404 em Problem Details, não HTML do Express", async () => {
    const res = await call("/nao-existe", { headers: auth });
    expect(res.status).toBe(404);
    expect(res.headers.get("content-type")).toContain("application/problem+json");
    await expect(res.json()).resolves.toMatchObject({ title: "rota-nao-encontrada" });
  });
});

describe("GET /metrics", () => {
  it("expõe o histograma de latência no formato Prometheus", async () => {
    await call("/health");
    const res = await call("/metrics", { headers: auth });

    expect(res.status).toBe(200);
    const body = await res.text();
    expect(body).toContain("drift_http_request_duration_seconds");
    // A rota é o padrão registrado, nunca o caminho concreto com id.
    expect(body).not.toMatch(/route="\/scans\/\d+"/);
  });
});

describe("rate limiting", () => {
  it("anuncia limite e saldo restante nos cabeçalhos", async () => {
    const res = await call("/scans/latest", { headers: auth });
    expect(res.headers.get("x-ratelimit-limit")).toBe("10000");
    expect(Number(res.headers.get("x-ratelimit-remaining"))).toBeGreaterThan(0);
  });
});
