import type { QueryExecutor, QueryResult, TransactionalExecutor } from "../../src/db/queryExecutor.js";

interface ScanRow extends Record<string, unknown> {
  id: number;
  created_at: string;
  code_dir: string;
  docs_dir: string;
  total_code_endpoints: number;
  total_doc_endpoints: number;
  total_code_env_vars: number;
  total_doc_env_vars: number;
}

interface FindingRow extends Record<string, unknown> {
  id: number;
  scan_id: number;
  type: string;
  severity: string;
  subject: string;
  message: string;
  doc_refs: unknown;
  code_refs: unknown;
  status: string;
  first_seen_scan_id: number;
  resolved_at: string | null;
}

const SEVERITY_RANK: Record<string, number> = { alta: 3, media: 2, baixa: 1 };

/**
 * Fake (não mock) do banco: uma implementação funcional simplificada das poucas consultas que
 * o `ScanRepository` emite, guardando as linhas em memória.
 *
 * Serve para exercitar de verdade a reconciliação entre scans — quais achados são novos, quais
 * viram `resolvido`, como o `first_seen_scan_id` é propagado, se o INSERT em lote preserva a
 * ordem do RETURNING — sem exigir um Postgres no ambiente de quem roda os testes. O teste de
 * integração contra o Postgres real continua existindo e cobre a camada SQL de fato.
 */
export class FakeDatabase implements TransactionalExecutor {
  private readonly scans: ScanRow[] = [];
  private readonly findings: FindingRow[] = [];
  private nextScanId = 1;
  private nextFindingId = 1;

  /** Statements observados, na ordem — permite asserções sobre lotes e uso do advisory lock. */
  readonly executedStatements: string[] = [];
  /** Falha injetada: quando definida, a próxima query que casar com o padrão lança. */
  failOnStatement?: { pattern: RegExp; error: Error };

  async transaction<T>(work: (tx: QueryExecutor) => Promise<T>): Promise<T> {
    const scansSnapshot = this.scans.map((row) => ({ ...row }));
    const findingsSnapshot = this.findings.map((row) => ({ ...row }));
    const idsSnapshot = { scan: this.nextScanId, finding: this.nextFindingId };

    this.executedStatements.push("BEGIN");
    try {
      const value = await work(this);
      this.executedStatements.push("COMMIT");
      return value;
    } catch (err) {
      // Rollback de verdade: restaura o estado anterior, para que um teste possa verificar que
      // uma falha no meio da transação não deixou scan nem findings gravados.
      this.scans.length = 0;
      this.scans.push(...scansSnapshot);
      this.findings.length = 0;
      this.findings.push(...findingsSnapshot);
      this.nextScanId = idsSnapshot.scan;
      this.nextFindingId = idsSnapshot.finding;
      this.executedStatements.push("ROLLBACK");
      throw err;
    }
  }

  query<R = Record<string, unknown>>(sql: string, params: readonly unknown[] = []): Promise<QueryResult<R>> {
    const normalized = sql.replace(/\s+/g, " ").trim();
    this.executedStatements.push(normalized);

    if (this.failOnStatement?.pattern.test(normalized)) {
      const { error } = this.failOnStatement;
      this.failOnStatement = undefined;
      return Promise.reject(error);
    }

    const rows = this.execute(normalized, params);
    return Promise.resolve({ rows: rows as R[], rowCount: rows.length });
  }

  private execute(sql: string, params: readonly unknown[]): Record<string, unknown>[] {
    if (sql.startsWith("SELECT pg_advisory_xact_lock")) return [{ pg_advisory_xact_lock: "" }];
    if (sql.startsWith("INSERT INTO scans")) return this.insertScan(params);
    if (sql.startsWith("INSERT INTO findings")) return this.insertFindings(params);
    if (sql.startsWith("UPDATE findings SET status = 'resolvido'")) return this.resolveFindings(params);
    if (sql.includes("FROM findings") && sql.includes("SELECT id FROM scans WHERE id <")) {
      return this.previousOpenFindings(params);
    }
    if (sql.includes("FROM findings") && sql.includes("WHERE scan_id = $1")) {
      return this.findingsOfScan(params);
    }
    if (sql.startsWith("SELECT * FROM scans ORDER BY id DESC LIMIT 1")) {
      return this.scans.length === 0 ? [] : [this.latestScan()];
    }
    if (sql.startsWith("SELECT * FROM scans WHERE id = $1")) {
      const found = this.scans.find((scan) => scan.id === Number(params[0]));
      return found ? [found] : [];
    }
    if (sql.startsWith("SELECT * FROM scans ORDER BY id DESC LIMIT $1")) {
      return [...this.scans].sort((a, b) => b.id - a.id).slice(0, Number(params[0]));
    }
    if (sql.includes("COUNT(f.id) FILTER")) return this.historyWithOpenCount(params);

    throw new Error(`FakeDatabase não reconhece o statement: ${sql}`);
  }

  private latestScan(): ScanRow {
    return [...this.scans].sort((a, b) => b.id - a.id)[0];
  }

  private insertScan(params: readonly unknown[]): Record<string, unknown>[] {
    const row: ScanRow = {
      id: this.nextScanId++,
      created_at: String(params[0]),
      code_dir: String(params[1]),
      docs_dir: String(params[2]),
      total_code_endpoints: Number(params[3]),
      total_doc_endpoints: Number(params[4]),
      total_code_env_vars: Number(params[5]),
      total_doc_env_vars: Number(params[6]),
    };
    this.scans.push(row);
    return [{ id: row.id }];
  }

  private insertFindings(params: readonly unknown[]): Record<string, unknown>[] {
    const COLUMNS = 8;
    const inserted: Record<string, unknown>[] = [];
    for (let offset = 0; offset + COLUMNS <= params.length; offset += COLUMNS) {
      const row: FindingRow = {
        id: this.nextFindingId++,
        scan_id: Number(params[offset]),
        type: String(params[offset + 1]),
        severity: String(params[offset + 2]),
        subject: String(params[offset + 3]),
        message: String(params[offset + 4]),
        doc_refs: JSON.parse(String(params[offset + 5])),
        code_refs: JSON.parse(String(params[offset + 6])),
        status: "aberto",
        first_seen_scan_id: Number(params[offset + 7]),
        resolved_at: null,
      };
      this.findings.push(row);
      inserted.push({ id: row.id });
    }
    return inserted;
  }

  private resolveFindings(params: readonly unknown[]): Record<string, unknown>[] {
    const ids = new Set((params[0] as number[]).map(Number));
    const resolvedAt = new Date().toISOString();
    const updated: Record<string, unknown>[] = [];
    for (const finding of this.findings) {
      if (!ids.has(finding.id)) continue;
      finding.status = "resolvido";
      finding.resolved_at = resolvedAt;
      updated.push({ id: finding.id, resolved_at: resolvedAt });
    }
    return updated;
  }

  private previousOpenFindings(params: readonly unknown[]): Record<string, unknown>[] {
    const currentScanId = Number(params[0]);
    const previous = [...this.scans].filter((scan) => scan.id < currentScanId).sort((a, b) => b.id - a.id).at(0);
    if (!previous) return [];
    return this.findings.filter((f) => f.scan_id === previous.id && f.status === "aberto").map((f) => ({ ...f }));
  }

  private findingsOfScan(params: readonly unknown[]): Record<string, unknown>[] {
    const scanId = Number(params[0]);
    return this.findings
      .filter((finding) => finding.scan_id === scanId)
      .sort(
        (a, b) =>
          (SEVERITY_RANK[b.severity] ?? 0) - (SEVERITY_RANK[a.severity] ?? 0) || a.subject.localeCompare(b.subject),
      )
      .map((finding) => ({ ...finding }));
  }

  private historyWithOpenCount(params: readonly unknown[]): Record<string, unknown>[] {
    return [...this.scans]
      .sort((a, b) => b.id - a.id)
      .slice(0, Number(params[0]))
      .map((scan) => ({
        ...scan,
        open_findings: this.findings.filter((f) => f.scan_id === scan.id && f.status === "aberto").length,
      }));
  }

  /** Número de statements de INSERT em findings — expõe se a escrita foi em lote ou em laço. */
  countStatements(pattern: RegExp): number {
    return this.executedStatements.filter((statement) => pattern.test(statement)).length;
  }

  get storedFindings(): readonly FindingRow[] {
    return this.findings;
  }
}
