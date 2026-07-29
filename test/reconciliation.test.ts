import { beforeEach, describe, expect, it } from "vitest";
import { ScanRepository } from "../src/db/repository.js";
import type { DriftFinding, ScanReport } from "../src/core/types.js";
import { FakeDatabase } from "./helpers/fakeDatabase.js";

let db: FakeDatabase;
let repository: ScanRepository;

beforeEach(() => {
  db = new FakeDatabase();
  repository = new ScanRepository(db);
});

function finding(overrides: Partial<DriftFinding> = {}): DriftFinding {
  return {
    type: "ENDPOINT_REMOVIDO",
    severity: "alta",
    subject: "GET /api/old",
    message: "documentado, mas ausente do código",
    docRefs: [{ file: "README.md", line: 1, context: "GET /api/old" }],
    codeRefs: [],
    ...overrides,
  };
}

function report(findings: DriftFinding[]): ScanReport {
  return {
    createdAt: new Date().toISOString(),
    codeDir: "src",
    docsDir: "docs",
    totalCodeEndpoints: 1,
    totalDocEndpoints: 1,
    totalCodeEnvVars: 0,
    totalDocEnvVars: 0,
    findings,
    coverageScore: 100,
  };
}

describe("ScanRepository.saveScan — reconciliação entre scans", () => {
  it("marca como novo tudo que aparece no primeiro scan", async () => {
    const result = await repository.saveScan(report([finding()]));

    expect(result.newFindings).toHaveLength(1);
    expect(result.resolvedFindings).toHaveLength(0);
    expect(result.persistedFindings[0]).toMatchObject({ status: "aberto", firstSeenScanId: result.scanId });
  });

  it("resolve o achado que desaparece no scan seguinte", async () => {
    await repository.saveScan(report([finding()]));
    const second = await repository.saveScan(report([]));

    expect(second.newFindings).toHaveLength(0);
    expect(second.resolvedFindings).toHaveLength(1);
    expect(second.resolvedFindings[0]).toMatchObject({ subject: "GET /api/old", status: "resolvido" });
    expect(second.resolvedFindings[0].resolvedAt).not.toBeNull();
  });

  it("preserva first_seen_scan_id enquanto o achado persistir", async () => {
    const first = await repository.saveScan(report([finding()]));
    const second = await repository.saveScan(report([finding()]));
    const third = await repository.saveScan(report([finding()]));

    expect(second.newFindings).toHaveLength(0);
    expect(second.persistedFindings[0].firstSeenScanId).toBe(first.scanId);
    expect(third.persistedFindings[0].firstSeenScanId).toBe(first.scanId);
    expect(third.persistedFindings[0].scanId).toBe(third.scanId);
  });

  it("reabre com novo first_seen quando o achado volta depois de resolvido", async () => {
    const first = await repository.saveScan(report([finding()]));
    await repository.saveScan(report([]));
    const third = await repository.saveScan(report([finding()]));

    expect(third.newFindings).toHaveLength(1);
    expect(third.persistedFindings[0].firstSeenScanId).toBe(third.scanId);
    expect(third.persistedFindings[0].firstSeenScanId).not.toBe(first.scanId);
  });

  it("distingue achados de mesmo subject e tipos diferentes", async () => {
    await repository.saveScan(report([finding({ type: "ENDPOINT_REMOVIDO", subject: "GET /x" })]));
    const second = await repository.saveScan(
      report([finding({ type: "ENDPOINT_NAO_DOCUMENTADO", severity: "media", subject: "GET /x" })]),
    );

    expect(second.newFindings).toHaveLength(1);
    expect(second.resolvedFindings).toHaveLength(1);
    expect(second.resolvedFindings[0].type).toBe("ENDPOINT_REMOVIDO");
  });

  it("não trunca subjects que contêm '::'", async () => {
    const subject = "[GRPC_METHOD] pedidos::v1::OrderService.CreateOrder";
    await repository.saveScan(report([finding({ type: "RECURSO_NAO_DOCUMENTADO", severity: "baixa", subject })]));
    const second = await repository.saveScan(
      report([finding({ type: "RECURSO_NAO_DOCUMENTADO", severity: "baixa", subject })]),
    );

    expect(second.newFindings).toHaveLength(0);
    expect(second.persistedFindings[0].subject).toBe(subject);
  });

  it("grava os achados em lote, não um INSERT por achado", async () => {
    const findings = Array.from({ length: 120 }, (_, index) => finding({ subject: `GET /api/rota-${index}` }));
    const result = await repository.saveScan(report(findings));

    expect(result.persistedFindings).toHaveLength(120);
    expect(db.countStatements(/^INSERT INTO findings/)).toBe(1);
    expect(new Set(result.persistedFindings.map((f) => f.id)).size).toBe(120);
  });

  it("respeita o limite de lote quando há muitos achados", async () => {
    const findings = Array.from({ length: 1100 }, (_, index) => finding({ subject: `GET /api/rota-${index}` }));
    await repository.saveScan(report(findings));

    // 1100 achados / 500 por lote = 3 statements.
    expect(db.countStatements(/^INSERT INTO findings/)).toBe(3);
  });

  it("associa cada id retornado ao achado correto, na ordem de inserção", async () => {
    const findings = [
      finding({ subject: "GET /a" }),
      finding({ subject: "GET /b" }),
      finding({ subject: "GET /c" }),
    ];
    const result = await repository.saveScan(report(findings));

    const bySubject = new Map(db.storedFindings.map((row) => [row.subject, row.id]));
    for (const persisted of result.persistedFindings) {
      expect(persisted.id).toBe(bySubject.get(persisted.subject));
    }
  });

  it("toma o advisory lock antes de ler o scan anterior", async () => {
    await repository.saveScan(report([finding()]));

    const lockIndex = db.executedStatements.findIndex((s) => s.startsWith("SELECT pg_advisory_xact_lock"));
    const readIndex = db.executedStatements.findIndex((s) => s.includes("SELECT id FROM scans WHERE id <"));
    expect(lockIndex).toBeGreaterThanOrEqual(0);
    expect(lockIndex).toBeLessThan(readIndex);
  });

  it("desfaz a transação inteira quando a gravação dos achados falha", async () => {
    db.failOnStatement = { pattern: /^INSERT INTO findings/, error: new Error("falha simulada") };

    await expect(repository.saveScan(report([finding()]))).rejects.toThrow("falha simulada");
    expect(db.executedStatements).toContain("ROLLBACK");
    expect(db.storedFindings).toHaveLength(0);
    await expect(repository.getLatestScan()).resolves.toBeNull();
  });
});

describe("ScanRepository — leitura", () => {
  it("devolve null quando não há nenhum scan", async () => {
    await expect(repository.getLatestScan()).resolves.toBeNull();
    await expect(repository.getScanById(42)).resolves.toBeNull();
  });

  it("ordena os achados por severidade real, e não em ordem alfabética", async () => {
    await repository.saveScan(
      report([
        finding({ severity: "baixa", subject: "b-baixa" }),
        finding({ severity: "alta", subject: "a-alta" }),
        finding({ severity: "media", subject: "c-media" }),
      ]),
    );

    const latest = await repository.getLatestScan();
    expect(latest?.findings.map((f) => f.severity)).toEqual(["alta", "media", "baixa"]);
  });

  it("conta os achados abertos por scan no histórico do dashboard", async () => {
    await repository.saveScan(report([finding({ subject: "GET /a" }), finding({ subject: "GET /b" })]));
    await repository.saveScan(report([finding({ subject: "GET /a" })]));

    const history = await repository.getScanHistoryWithOpenFindingsCount(10);
    expect(history.map((row) => row.open_findings)).toEqual([1, 1]);
  });
});
