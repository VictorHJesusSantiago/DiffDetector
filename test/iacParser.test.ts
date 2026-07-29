import { beforeAll, describe, expect, it } from "vitest";
import { parseTerraformVariables, parseKubernetesEnvVars, parseCiCdEnvVars } from "../src/parsers/iacParser.js";
import type { ScanSource } from "../src/core/scanSource.js";
import { sourceOf } from "./helpers/scanSource.js";

let source: ScanSource;

beforeAll(async () => {
  source = await sourceOf("test/fixtures/iac/code");
});

describe("parseTerraformVariables", () => {
  it("extrai variáveis declaradas em .tf", async () => {
    const vars = await parseTerraformVariables(source);
    expect(vars.map((v) => v.name).sort()).toEqual(["API_KEY", "DB_HOST"]);
  });
});

describe("parseKubernetesEnvVars", () => {
  it("extrai env de containers e chaves de ConfigMap", async () => {
    const vars = await parseKubernetesEnvVars(source);
    const names = vars.map((v) => v.name).sort();
    expect(names).toEqual(["FEATURE_FLAG_X", "LOG_LEVEL", "REDIS_HOST"]);
  });

  it("não confunde um workflow de CI com um manifesto Kubernetes", async () => {
    const vars = await parseKubernetesEnvVars(source);
    expect(vars.some((v) => v.file.includes(".github"))).toBe(false);
  });
});

describe("parseCiCdEnvVars", () => {
  it("extrai secrets referenciados e variáveis do bloco env em GitHub Actions", async () => {
    const vars = await parseCiCdEnvVars(source);
    const names = vars.map((v) => v.name).sort();
    expect(names).toEqual(["DEPLOY_TOKEN", "NPM_TOKEN"]);
  });
});
