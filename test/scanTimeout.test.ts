import { describe, expect, it } from "vitest";
import { runScan, ScanTimeoutError } from "../src/core/scanner.js";
import { ScanSource } from "../src/core/scanSource.js";
import { parseCodeDirectory } from "../src/parsers/codeParser.js";

describe("runScan — limite de tempo", () => {
  it("conclui normalmente quando o scan cabe no limite", async () => {
    const report = await runScan({
      codeDir: "test/fixtures/code",
      docsDir: "test/fixtures/docs",
      timeoutMs: 60_000,
    });
    expect(report.findings.length).toBeGreaterThan(0);
  });

  it("interrompe com ScanTimeoutError quando o limite é excedido", async () => {
    // 1 ms garante que o limite estoure já na primeira fronteira de arquivo.
    await expect(
      runScan({ codeDir: "test/fixtures", docsDir: "test/fixtures", timeoutMs: 1 }),
    ).rejects.toThrow(ScanTimeoutError);
  });

  it("expõe o valor do limite na mensagem, em português", async () => {
    const erro = await runScan({ codeDir: "test/fixtures", docsDir: "test/fixtures", timeoutMs: 1 }).catch(
      (err: unknown) => err,
    );

    expect(erro).toBeInstanceOf(ScanTimeoutError);
    expect((erro as ScanTimeoutError).timeoutMs).toBe(1);
    expect((erro as Error).message).toContain("tempo limite de 1 ms");
  });

  it("respeita cancelamento externo via AbortSignal", async () => {
    const controller = new AbortController();
    controller.abort(new Error("cancelado pelo chamador"));

    await expect(
      runScan({
        codeDir: "test/fixtures/code",
        docsDir: "test/fixtures/docs",
        signal: controller.signal,
        timeoutMs: 0,
      }),
    ).rejects.toThrow("cancelado pelo chamador");
  });

  it("não impõe limite quando timeoutMs é 0", async () => {
    const report = await runScan({
      codeDir: "test/fixtures/code",
      docsDir: "test/fixtures/docs",
      timeoutMs: 0,
    });
    expect(report).toBeDefined();
  });
});

describe("ScanSource — propagação do cancelamento", () => {
  it("interrompe a coleta assim que o sinal é abortado", async () => {
    const controller = new AbortController();
    const source = await ScanSource.create("test/fixtures/code", { signal: controller.signal });
    controller.abort(new Error("parou"));

    await expect(parseCodeDirectory(source)).rejects.toThrow("parou");
  });
});
