import { describe, expect, it } from "vitest";
import { parseMultiLangRoutes } from "../src/parsers/multiLangRouteParser.js";
import { inMemorySource, sourceOf } from "./helpers/scanSource.js";

describe("parseMultiLangRoutes", () => {
  it("extrai endpoints de Java/Spring, Go, Ruby, PHP, C# e Rust", async () => {
    const endpoints = await parseMultiLangRoutes(await sourceOf("test/fixtures/multilang/code"));
    const keys = endpoints.map((e) => `${e.method} ${e.path}`).sort();

    expect(keys).toEqual(
      [
        "GET /api/health",
        "GET /api/invoices",
        "GET /api/legacy",
        "GET /api/orders",
        "GET /api/ping",
        "GET /api/products",
        "GET /api/users/:id",
        "POST /api/invoices",
        "POST /api/orders",
        "POST /api/products",
        "POST /api/users",
      ].sort(),
    );
  });

  it("ignora fontes copiados para diretórios de saída de build", async () => {
    const source = inMemorySource({
      "src/UserController.java": '@GetMapping("/api/atual")\npublic void atual() {}',
      "target/classes/UserController.java": '@GetMapping("/api/obsoleto")\npublic void obsoleto() {}',
      "bin/Legacy.cs": '[HttpGet("/api/binario")]',
      "obj/Debug/Old.cs": '[HttpGet("/api/objeto")]',
    });

    const endpoints = await parseMultiLangRoutes(source);
    expect(endpoints.map((e) => e.path)).toEqual(["/api/atual"]);
  });
});
