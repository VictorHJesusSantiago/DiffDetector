import { beforeAll, describe, expect, it } from "vitest";
import { parsePostmanCollections } from "../src/parsers/postmanParser.js";
import { parseAsyncApiChannels } from "../src/parsers/asyncapiParser.js";
import { parseJsDocRoutes } from "../src/parsers/jsdocParser.js";
import { parseHtmlDocs } from "../src/parsers/htmlDocParser.js";
import type { ScanSource } from "../src/core/scanSource.js";
import { sourceOf } from "./helpers/scanSource.js";

let code: ScanSource;
let docs: ScanSource;

beforeAll(async () => {
  [code, docs] = await Promise.all([
    sourceOf("test/fixtures/docsources/code"),
    sourceOf("test/fixtures/docsources/docs"),
  ]);
});

describe("parsePostmanCollections", () => {
  it("extrai endpoints de uma collection, incluindo itens aninhados em pastas", async () => {
    const refs = await parsePostmanCollections(docs);
    const keys = refs.map((r) => `${r.method} ${r.path}`).sort();
    expect(keys).toEqual(["GET /api/orders", "POST /api/orders"]);
  });
});

describe("parseAsyncApiChannels", () => {
  it("extrai canais como tópicos de fila documentados", async () => {
    const refs = await parseAsyncApiChannels(docs);
    expect(refs.map((r) => r.subject).sort()).toEqual(["order.cancelled", "order.created"]);
    expect(refs.every((r) => r.kind === "QUEUE_TOPICO")).toBe(true);
  });
});

describe("parseJsDocRoutes", () => {
  it("extrai rotas documentadas via comentário @route embutido no código", async () => {
    const refs = await parseJsDocRoutes(code);
    expect(refs).toEqual([expect.objectContaining({ method: "GET", path: "/api/internal/status" })]);
  });
});

describe("parseHtmlDocs", () => {
  it("extrai endpoints e env vars de HTML exportado (Confluence/Notion)", async () => {
    const facts = await parseHtmlDocs(docs);
    expect(facts.endpoints).toEqual([expect.objectContaining({ method: "GET", path: "/api/legacy-report" })]);
    expect(facts.envVars.map((e) => e.name)).toContain("LEGACY_REPORT_TOKEN");
  });
});
