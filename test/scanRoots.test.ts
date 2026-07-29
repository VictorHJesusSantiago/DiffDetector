import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { ScanRootNotAllowedError, ScanRootPolicy } from "../src/core/scanRoots.js";

describe("ScanRootPolicy", () => {
  const policy = new ScanRootPolicy(["test/fixtures"]);

  it("aceita a própria raiz e seus descendentes", () => {
    expect(policy.assertAllowed("test/fixtures")).toBe(resolve("test/fixtures"));
    expect(policy.assertAllowed("test/fixtures/code")).toBe(resolve("test/fixtures/code"));
  });

  it("rejeita travessia para fora da raiz permitida", () => {
    expect(() => policy.assertAllowed("test/fixtures/../../src")).toThrow(ScanRootNotAllowedError);
    expect(() => policy.assertAllowed("/etc")).toThrow(ScanRootNotAllowedError);
    expect(() => policy.assertAllowed("../..")).toThrow(ScanRootNotAllowedError);
  });

  it("não aceita um irmão cujo nome apenas começa com o da raiz", () => {
    const sibling = new ScanRootPolicy(["test/fix"]);
    expect(() => sibling.assertAllowed("test/fixtures")).toThrow(ScanRootNotAllowedError);
  });

  it("usa o diretório de trabalho quando DRIFT_ALLOWED_ROOTS não está definida", () => {
    const fromEnv = ScanRootPolicy.fromEnvironment({}, "/base");
    expect(fromEnv.allowedRoots).toEqual([resolve("/base")]);
  });

  it("lê múltiplas raízes separadas por vírgula", () => {
    const fromEnv = ScanRootPolicy.fromEnvironment({ DRIFT_ALLOWED_ROOTS: "src, test" }, "/base");
    expect(fromEnv.allowedRoots).toEqual([resolve("src"), resolve("test")]);
  });

  it("resolve links simbólicos antes de comparar", async () => {
    await expect(policy.assertAllowedResolvingLinks("test/fixtures/code")).resolves.toBe(
      await import("node:fs/promises").then((fs) => fs.realpath(resolve("test/fixtures/code"))),
    );
    await expect(policy.assertAllowedResolvingLinks("src")).rejects.toThrow(ScanRootNotAllowedError);
  });
});
