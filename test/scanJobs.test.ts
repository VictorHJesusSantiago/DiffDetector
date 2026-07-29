import { describe, expect, it } from "vitest";
import { QueueFullError, ScanJobQueue } from "../src/api/scanJobs.js";
import { ScanTimeoutError } from "../src/core/scanner.js";
import type { ScanReport } from "../src/core/types.js";

function report(): ScanReport {
  return {
    createdAt: new Date().toISOString(),
    codeDir: "src",
    docsDir: "docs",
    totalCodeEndpoints: 0,
    totalDocEndpoints: 0,
    totalCodeEnvVars: 0,
    totalDocEnvVars: 0,
    findings: [],
    coverageScore: 100,
  };
}

const deferred = () => {
  let resolveFn: () => void = () => undefined;
  const promise = new Promise<void>((resolve) => {
    resolveFn = resolve;
  });
  return { promise, resolve: resolveFn };
};

describe("ScanJobQueue", () => {
  it("retorna imediatamente, sem esperar o scan terminar", async () => {
    const bloqueio = deferred();
    const queue = new ScanJobQueue({
      execute: async () => {
        await bloqueio.promise;
        return { report: report(), scanId: 1, newFindings: [], resolvedFindings: [] };
      },
    });

    // `submit` é síncrono: se ele esperasse o scan, esta linha só retornaria após o `resolve`
    // lá embaixo — que ainda não aconteceu.
    const job = queue.submit({ codeDir: "src", docsDir: "docs" });

    expect(job.id).toMatch(/^[0-9a-f-]{36}$/);
    expect(job.status).not.toBe("concluido");
    expect(job.report).toBeUndefined();
    expect(queue.get(job.id)).toBeDefined();

    bloqueio.resolve();
    await queue.drain();
    expect(queue.get(job.id)?.status).toBe("concluido");
  });

  it("guarda o relatório e o scanId no job concluído", async () => {
    const queue = new ScanJobQueue({
      execute: () =>
        Promise.resolve({ report: report(), scanId: 42, newFindings: [], resolvedFindings: [] }),
    });

    const job = queue.submit({ codeDir: "src", docsDir: "docs" });
    await queue.drain();

    const concluido = queue.get(job.id);
    expect(concluido).toMatchObject({ status: "concluido", scanId: 42 });
    expect(concluido?.report).toBeDefined();
  });

  it("respeita o teto de concorrência", async () => {
    const bloqueio = deferred();
    let simultaneos = 0;
    let pico = 0;

    const queue = new ScanJobQueue({
      concurrency: 2,
      execute: async () => {
        simultaneos++;
        pico = Math.max(pico, simultaneos);
        await bloqueio.promise;
        simultaneos--;
        return { report: report(), scanId: 1, newFindings: [], resolvedFindings: [] };
      },
    });

    for (let i = 0; i < 6; i++) queue.submit({ codeDir: "src", docsDir: "docs" });
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(queue.runningCount).toBe(2);

    bloqueio.resolve();
    await queue.drain();
    expect(pico).toBe(2);
  });

  it("recusa novas submissões quando a fila enche (load shedding)", async () => {
    const bloqueio = deferred();
    const queue = new ScanJobQueue({
      concurrency: 1,
      maxQueued: 2,
      execute: async () => {
        await bloqueio.promise;
        return { report: report(), scanId: 1, newFindings: [], resolvedFindings: [] };
      },
    });

    queue.submit({ codeDir: "src", docsDir: "docs" }); // vai direto para execução
    queue.submit({ codeDir: "src", docsDir: "docs" }); // fila: 1
    queue.submit({ codeDir: "src", docsDir: "docs" }); // fila: 2

    expect(() => queue.submit({ codeDir: "src", docsDir: "docs" })).toThrow(QueueFullError);

    bloqueio.resolve();
    await queue.drain();
  });

  it("marca o job como falhou e expõe mensagem segura em erro desconhecido", async () => {
    const queue = new ScanJobQueue({
      execute: () => Promise.reject(new Error("connection to 10.0.0.7:5432 refused, password=segredo")),
    });

    const job = queue.submit({ codeDir: "src", docsDir: "docs" });
    await queue.drain();

    const falhou = queue.get(job.id);
    expect(falhou?.status).toBe("falhou");
    expect(falhou?.error).toBe("O scan falhou.");
    expect(falhou?.error).not.toContain("segredo");
    expect(falhou?.error).not.toContain("10.0.0.7");
  });

  it("repassa a mensagem de erros de domínio conhecidos", async () => {
    const queue = new ScanJobQueue({ execute: () => Promise.reject(new ScanTimeoutError(5000)) });

    const job = queue.submit({ codeDir: "src", docsDir: "docs" });
    await queue.drain();

    expect(queue.get(job.id)?.error).toContain("tempo limite de 5000 ms");
  });

  it("continua processando a fila depois de um job falhar", async () => {
    let chamadas = 0;
    const queue = new ScanJobQueue({
      concurrency: 1,
      execute: () => {
        chamadas++;
        if (chamadas === 1) return Promise.reject(new Error("falha"));
        return Promise.resolve({ report: report(), scanId: chamadas, newFindings: [], resolvedFindings: [] });
      },
    });

    const primeiro = queue.submit({ codeDir: "src", docsDir: "docs" });
    const segundo = queue.submit({ codeDir: "src", docsDir: "docs" });
    await queue.drain();

    expect(queue.get(primeiro.id)?.status).toBe("falhou");
    expect(queue.get(segundo.id)?.status).toBe("concluido");
  });
});
