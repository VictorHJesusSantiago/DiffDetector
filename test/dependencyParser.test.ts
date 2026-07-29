import { beforeAll, describe, expect, it } from "vitest";
import { parseCodeDependencies, parseDocDependencies } from "../src/parsers/dependencyParser.js";
import { compareFacts } from "../src/core/driftEngine.js";
import type { ScanSource } from "../src/core/scanSource.js";
import { inMemorySource, sourceOf } from "./helpers/scanSource.js";

const CODE_DIR = "test/fixtures/deps/code";
const DOCS_DIR = "test/fixtures/deps/docs";

let code: ScanSource;
let docs: ScanSource;

beforeAll(async () => {
  [code, docs] = await Promise.all([sourceOf(CODE_DIR), sourceOf(DOCS_DIR)]);
});

describe("parseCodeDependencies / parseDocDependencies", () => {
  it("lê dependências reais do package.json e versões citadas na doc", async () => {
    const codeDeps = await parseCodeDependencies(code);
    expect(codeDeps).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ name: "express", version: "4.19.2" }),
        expect.objectContaining({ name: "left-pad", version: "1.3.0" }),
      ]),
    );

    const docDeps = await parseDocDependencies(docs);
    expect(docDeps).toEqual(expect.arrayContaining([expect.objectContaining({ name: "express", version: "4.17.0" })]));
  });

  it("compareFacts sinaliza DEPENDENCIA_DIVERGENTE quando as versões não batem", async () => {
    const codeDeps = await parseCodeDependencies(code);
    const docDeps = await parseDocDependencies(docs);

    const report = compareFacts({ endpoints: [], envVars: [] }, { endpoints: [], envVars: [] }, CODE_DIR, DOCS_DIR, {
      codeDependencies: codeDeps,
      docDependencies: docDeps,
    });

    const finding = report.findings.find((f) => f.type === "DEPENDENCIA_DIVERGENTE");
    expect(finding).toBeDefined();
    expect(finding?.subject).toBe("express");
    expect(finding?.message).toContain("4.17.0");
    expect(finding?.message).toContain("4.19.2");
  });
});

describe("parseDocDependencies — precisão do reconhecimento", () => {
  it("reconhece as formas explícitas de citar uma versão", async () => {
    const source = inMemorySource({
      "GUIA.md": [
        "Requer express v4.17.0 no servidor.",
        "Instale react@18.2.0 no cliente.",
        "O pacote `fastify` 4.26.1 é opcional.",
        "Use @nestjs/core@10.3.0 para o backend.",
      ].join("\n"),
    });

    const found = new Map((await parseDocDependencies(source)).map((dep) => [dep.name, dep.version]));

    expect(found.get("express")).toBe("4.17.0");
    expect(found.get("react")).toBe("18.2.0");
    expect(found.get("fastify")).toBe("4.26.1");
    expect(found.get("@nestjs/core")).toBe("10.3.0");
  });

  it("não trata prosa com números como dependência", async () => {
    const source = inMemorySource({
      "PROSA.md": [
        "O serviço escuta na porta 8080 do host.",
        "Veja a seção 3.2 do manual.",
        "Este documento está na versão 2.1.0.",
        "O tempo médio de resposta é 1.5 segundos.",
        "Migramos 12.000 registros no total.",
      ].join("\n"),
    });

    expect(await parseDocDependencies(source)).toEqual([]);
  });
});
