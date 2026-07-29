import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { loadConfig, loadIgnoreList } from "../src/core/config.js";

async function withTempFile(name: string, content: string): Promise<string> {
  const dir = await mkdtemp(join(tmpdir(), "drift-config-"));
  const path = join(dir, name);
  await writeFile(path, content, "utf-8");
  return path;
}

describe("loadConfig", () => {
  it("devolve o padrão quando o arquivo não existe", async () => {
    await expect(loadConfig("nao/existe/drift.config.json")).resolves.toEqual({});
  });

  it("lê a configuração de um JSON válido", async () => {
    const path = await withTempFile("drift.config.json", '{"renameDetectionMaxDistance": 5}');
    await expect(loadConfig(path)).resolves.toEqual({ renameDetectionMaxDistance: 5 });
  });

  it("falha alto quando o JSON é inválido, em vez de descartar a config em silêncio", async () => {
    const path = await withTempFile("drift.config.json", '{"disabledTypes": ["A",]}');
    await expect(loadConfig(path)).rejects.toThrow(/não é um JSON válido/);
  });

  it("rejeita um JSON válido que não seja um objeto", async () => {
    const path = await withTempFile("drift.config.json", "[1, 2, 3]");
    await expect(loadConfig(path)).rejects.toThrow(/precisa conter um objeto JSON/);
  });
});

describe("loadIgnoreList", () => {
  it("devolve lista vazia quando o arquivo não existe", async () => {
    await expect(loadIgnoreList("nao/existe/drift-ignore.json")).resolves.toEqual([]);
  });

  it("falha alto quando o conteúdo não é um array", async () => {
    const path = await withTempFile("drift-ignore.json", '{"type": "ENDPOINT_REMOVIDO"}');
    await expect(loadIgnoreList(path)).rejects.toThrow(/precisa ser um array JSON/);
  });
});
