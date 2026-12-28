import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { migrate } from "../src/db/migrate.js";
import { getPool, closePool } from "../src/db/pool.js";
import { saveScan } from "../src/db/repository.js";
import type { ScanReport } from "../src/core/types.js";

let dbAvailable = true;

function isIsolatedLocalTestDatabase(connectionString: string | undefined): boolean {
  if (!connectionString) return false;

  try {
    const url = new URL(connectionString);
    const host = url.hostname.replace(/^\[|\]$/g, "");
    const databaseName = decodeURIComponent(url.pathname.slice(1));
    const isPostgres = /^postgres(?:ql)?:$/.test(url.protocol);
    const isLocal = ["localhost", "127.0.0.1", "::1"].includes(host);
    const isTestDatabase = /(?:^|[_-])test(?:$|[_-])/i.test(databaseName);
    return isPostgres && isLocal && isTestDatabase;
  } catch {
    return false;
  }
}

beforeAll(async () => {
  if (!isIsolatedLocalTestDatabase(process.env.DATABASE_URL)) {
    dbAvailable = false;
    console.warn("Postgres integration test skipped: DATABASE_URL must target a local database named with a test suffix.");
    return;
  }

  try {
    await migrate();
    await getPool().query("DELETE FROM findings");
    await getPool().query("DELETE FROM scans");
  } catch {
    dbAvailable = false;
  }
});

afterAll(async () => {
  if (dbAvailable) {
    await getPool().query("DELETE FROM findings").catch(() => {});
    await getPool().query("DELETE FROM scans").catch(() => {});
  }
  await closePool();
});

function makeReport(overrides: Partial<ScanReport> = {}): ScanReport {
  return {
    createdAt: new Date().toISOString(),
    codeDir: "test/fixtures/code",
    docsDir: "test/fixtures/docs",
    totalCodeEndpoints: 1,
    totalDocEndpoints: 1,
    totalCodeEnvVars: 1,
    totalDocEnvVars: 1,
    findings: [],
    coverageScore: 100,
    ...overrides,
  };
}

describe("repository.saveScan (requer Postgres em DATABASE_URL)", () => {
  it("marca findings como resolvidos quando desaparecem no scan seguinte", async () => {
    if (!dbAvailable) {
      console.warn("Postgres indisponível — pulando teste de integração do repositório.");
      return;
    }

    const first = await saveScan(
      makeReport({
        findings: [
          {
            type: "ENDPOINT_REMOVIDO",
            severity: "alta",
            subject: "GET /api/old",
            message: "removido",
            docRefs: [{ file: "README.md", line: 1, context: "GET /api/old" }],
            codeRefs: [],
          },
        ],
      }),
    );
    expect(first.newFindings).toHaveLength(1);
    expect(first.resolvedFindings).toHaveLength(0);

    const second = await saveScan(makeReport({ findings: [] }));
    expect(second.resolvedFindings).toHaveLength(1);
    expect(second.resolvedFindings[0].subject).toBe("GET /api/old");
    expect(second.newFindings).toHaveLength(0);
  });
});
