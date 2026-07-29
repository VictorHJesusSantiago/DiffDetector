import { describe, expect, it } from "vitest";
import { parseCodeDirectory } from "../src/parsers/codeParser.js";
import { inMemorySource, sourceOf } from "./helpers/scanSource.js";

describe("parseCodeDirectory", () => {
  it("extrai endpoints e variáveis de ambiente do código Express", async () => {
    const facts = await parseCodeDirectory(await sourceOf("test/fixtures/code"));

    expect(facts.endpoints).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ method: "GET", path: "/api/users/:id" }),
        expect.objectContaining({ method: "POST", path: "/api/users" }),
        expect.objectContaining({ method: "DELETE", path: "/api/users/:id/sessions" }),
      ]),
    );
    expect(facts.endpoints).toHaveLength(3);

    const envNames = facts.envVars.map((e) => e.name).sort();
    expect(envNames).toEqual(["DATABASE_URL", "FEATURE_NEW_CHECKOUT", "PORT"]);
  });

  it("extrai rotas Flask/FastAPI e os.environ de Python", async () => {
    const source = inMemorySource({
      "app.py": [
        "@app.get('/api/health')",
        "def health():",
        "    return {'ok': True}",
        "",
        "@router.post('/api/items/<item_id>')",
        "def create(item_id):",
        "    token = os.getenv('SERVICE_TOKEN')",
        "    return token",
      ].join("\n"),
    });

    const facts = await parseCodeDirectory(source);

    expect(facts.endpoints).toEqual([
      expect.objectContaining({ method: "GET", path: "/api/health", line: 1 }),
      expect.objectContaining({ method: "POST", path: "/api/items/:item_id", line: 5 }),
    ]);
    expect(facts.envVars).toEqual([expect.objectContaining({ name: "SERVICE_TOKEN", line: 7 })]);
  });
});
