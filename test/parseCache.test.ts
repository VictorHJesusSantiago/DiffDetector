import { afterEach, describe, expect, it } from "vitest";
import { unlink } from "node:fs/promises";
import { parseCodeDirectory } from "../src/parsers/codeParser.js";
import { parseAllExtraResources } from "../src/parsers/extraResourceParser.js";
import { ParseCache } from "../src/core/parseCache.js";
import { ScanSource, type FileEntry } from "../src/core/scanSource.js";

const CACHE_PATH = "test/.tmp-drift-cache.json";
const FIXTURE_DIR = "test/fixtures/code";

const entryOf = (overrides: Partial<FileEntry> = {}): FileEntry => ({
  relPath: "app.ts",
  basename: "app.ts",
  extension: "ts",
  hasDotSegment: false,
  mtimeMs: 1,
  size: 2,
  ...overrides,
});

afterEach(async () => {
  await unlink(CACHE_PATH).catch(() => {
    // O arquivo pode não ter sido criado por este teste; a limpeza é best-effort.
  });
});

describe("ParseCache", () => {
  it("reaproveita fatos de arquivos não modificados entre duas chamadas", async () => {
    const cache1 = new ParseCache(CACHE_PATH);
    await cache1.load();
    const first = await parseCodeDirectory(await ScanSource.create(FIXTURE_DIR, { cache: cache1 }));
    await cache1.save();
    expect(cache1.misses).toBeGreaterThan(0);
    expect(cache1.hits).toBe(0);

    const cache2 = new ParseCache(CACHE_PATH);
    await cache2.load();
    const second = await parseCodeDirectory(await ScanSource.create(FIXTURE_DIR, { cache: cache2 }));
    await cache2.save();

    expect(cache2.hits).toBeGreaterThan(0);
    expect(second.endpoints).toEqual(first.endpoints);
    expect(second.envVars).toEqual(first.envVars);
  });

  it("cobre todos os parsers, e não apenas o codeParser", async () => {
    const cache1 = new ParseCache(CACHE_PATH);
    await cache1.load();
    const first = await parseAllExtraResources(await ScanSource.create("test/fixtures/extras/code", { cache: cache1 }));
    await cache1.save();

    const cache2 = new ParseCache(CACHE_PATH);
    await cache2.load();
    const second = await parseAllExtraResources(
      await ScanSource.create("test/fixtures/extras/code", { cache: cache2 }),
    );

    expect(cache2.hits).toBeGreaterThan(0);
    expect(second).toEqual(first);
  });

  it("mantém resultados de parsers diferentes separados para o mesmo arquivo", () => {
    const cache = new ParseCache(CACHE_PATH);
    const entry = entryOf();

    cache.set("codeParser", entry, [{ marca: "código" }]);
    cache.set("jsdoc", entry, [{ marca: "doc" }]);

    expect(cache.get("codeParser", entry)).toEqual([{ marca: "código" }]);
    expect(cache.get("jsdoc", entry)).toEqual([{ marca: "doc" }]);
  });

  it("invalida a entrada quando mtime ou tamanho mudam", () => {
    const cache = new ParseCache(CACHE_PATH);
    const entry = entryOf();

    cache.set("codeParser", entry, [{ v: 1 }]);
    expect(cache.get("codeParser", entryOf({ mtimeMs: 999 }))).toBeNull();
    expect(cache.get("codeParser", entryOf({ size: 999 }))).toBeNull();
    expect(cache.get("codeParser", entry)).toEqual([{ v: 1 }]);
  });
});
