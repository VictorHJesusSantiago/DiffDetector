import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

// Limites propositalmente baixos: este arquivo existe para exercitar o 429 de ponta a ponta.
// Vitest dá a cada arquivo de teste seu próprio registro de módulos, então estes valores não
// afetam os demais testes de API.
process.env.DRIFT_ALLOWED_ROOTS = "test/fixtures";
process.env.DRIFT_API_TOKEN = "token-de-teste";
process.env.LOG_LEVEL = "error";
process.env.DRIFT_RATE_LIMIT_CAPACITY = "3";
process.env.DRIFT_RATE_LIMIT_REFILL_PER_SECOND = "0.01";

const { app } = await import("../src/api/server.js");

let server: Server;
let baseUrl: string;
const auth = { authorization: "Bearer token-de-teste" };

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

describe("rate limiting de ponta a ponta", () => {
  it("responde 429 com Retry-After depois de esgotar a rajada", async () => {
    const respostas: Response[] = [];
    for (let tentativa = 0; tentativa < 5; tentativa++) {
      respostas.push(await fetch(`${baseUrl}/scans/latest`, { headers: auth }));
    }

    const excedida = respostas.find((res) => res.status === 429);
    expect(excedida, "esperava ao menos uma resposta 429 após 5 chamadas com capacidade 3").toBeDefined();
    expect(Number(excedida?.headers.get("retry-after"))).toBeGreaterThan(0);
    expect(excedida?.headers.get("content-type")).toContain("application/problem+json");
    await expect(excedida?.json()).resolves.toMatchObject({ title: "limite-excedido", status: 429 });
  });

  it("nunca limita /health, para não derrubar o probe de liveness junto com a carga", async () => {
    for (let tentativa = 0; tentativa < 20; tentativa++) {
      const res = await fetch(`${baseUrl}/health`);
      expect(res.status).toBe(200);
    }
  });
});
