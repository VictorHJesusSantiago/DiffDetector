import { beforeAll, describe, expect, it } from "vitest";
import { parseEnvExampleFiles } from "../src/parsers/envExampleParser.js";
import { parseOpenApiSpecs } from "../src/parsers/openapiParser.js";
import { parseDockerInfra } from "../src/parsers/dockerInfraParser.js";
import type { ScanSource } from "../src/core/scanSource.js";
import { sourceOf } from "./helpers/scanSource.js";

let code: ScanSource;
let docs: ScanSource;

beforeAll(async () => {
  [code, docs] = await Promise.all([
    sourceOf("test/fixtures/extra-sources/code"),
    sourceOf("test/fixtures/extra-sources/docs"),
  ]);
});

describe("parseEnvExampleFiles", () => {
  it("extrai variáveis de .env.example", async () => {
    const refs = await parseEnvExampleFiles(code);
    expect(refs.map((r) => r.name).sort()).toEqual(["API_TOKEN", "DATABASE_URL"]);
  });
});

describe("parseOpenApiSpecs", () => {
  it("extrai endpoints de um spec OpenAPI YAML", async () => {
    const refs = await parseOpenApiSpecs(docs);
    const keys = refs.map((r) => `${r.method} ${r.path}`).sort();
    expect(keys).toEqual(["DELETE /api/orders/:id", "GET /api/orders", "POST /api/orders"]);
  });
});

describe("parseDockerInfra", () => {
  it("extrai env vars de Dockerfile e docker-compose.yml", async () => {
    const refs = await parseDockerInfra(code);
    const names = refs.map((r) => r.name).sort();
    expect(names).toEqual(["BUILD_ID", "CACHE_TTL_SECONDS", "NODE_ENV", "REDIS_URL"]);
  });
});
