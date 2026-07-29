import type { QueryExecutor, QueryResult, TransactionalExecutor } from "../../src/db/queryExecutor.js";

interface AppliedMigration {
  version: string;
  name: string;
  applied_at: string;
}

/**
 * Fake do banco para o runner de migrações: emula apenas o que ele consulta — existência de
 * tabela (`to_regclass`), a tabela de controle `schema_migrations` e o advisory lock — e
 * registra o SQL de cada migração executada.
 *
 * Cobre as decisões do runner (baseline de banco pré-existente, pular versões já aplicadas,
 * ordem, atomicidade) sem exigir Postgres. A validade do SQL em si é verificada pelo teste de
 * integração, que roda contra um Postgres real no CI.
 */
export class FakeMigrationDatabase implements TransactionalExecutor {
  private readonly tables = new Set<string>();
  private readonly applied: AppliedMigration[] = [];

  /** SQL das migrações efetivamente executadas, na ordem. */
  readonly executedMigrations: string[] = [];
  readonly executedStatements: string[] = [];
  failOnMigrationContaining?: string;

  constructor(tabelasPreExistentes: readonly string[] = []) {
    for (const table of tabelasPreExistentes) this.tables.add(table);
  }

  async transaction<T>(work: (tx: QueryExecutor) => Promise<T>): Promise<T> {
    const tablesSnapshot = new Set(this.tables);
    const appliedSnapshot = this.applied.map((row) => ({ ...row }));

    this.executedStatements.push("BEGIN");
    try {
      const value = await work(this);
      this.executedStatements.push("COMMIT");
      return value;
    } catch (err) {
      this.tables.clear();
      for (const table of tablesSnapshot) this.tables.add(table);
      this.applied.length = 0;
      this.applied.push(...appliedSnapshot);
      this.executedStatements.push("ROLLBACK");
      throw err;
    }
  }

  query<R = Record<string, unknown>>(sql: string, params: readonly unknown[] = []): Promise<QueryResult<R>> {
    const normalized = sql.replace(/\s+/g, " ").trim();
    this.executedStatements.push(normalized);
    const rows = this.execute(normalized, params);
    return Promise.resolve({ rows: rows as R[], rowCount: rows.length });
  }

  get appliedVersions(): string[] {
    return this.applied.map((row) => row.version);
  }

  hasTable(name: string): boolean {
    return this.tables.has(name);
  }

  private execute(sql: string, params: readonly unknown[]): Record<string, unknown>[] {
    if (sql.startsWith("SELECT pg_advisory_xact_lock")) return [{ pg_advisory_xact_lock: "" }];

    if (sql.startsWith("SELECT to_regclass")) {
      return [{ existe: this.tables.has(String(params[0])) }];
    }

    if (sql.startsWith("CREATE TABLE IF NOT EXISTS schema_migrations")) {
      this.tables.add("schema_migrations");
      return [];
    }

    if (sql.startsWith("SELECT version FROM schema_migrations")) {
      return this.applied.map((row) => ({ version: row.version }));
    }

    if (sql.startsWith("SELECT version, applied_at FROM schema_migrations")) {
      return this.applied.map((row) => ({ version: row.version, applied_at: row.applied_at }));
    }

    if (sql.startsWith("INSERT INTO schema_migrations")) {
      this.applied.push({
        version: String(params[0]),
        name: String(params[1]),
        applied_at: new Date().toISOString(),
      });
      return [];
    }

    // Qualquer outro statement é o corpo de uma migração.
    if (this.failOnMigrationContaining && sql.includes(this.failOnMigrationContaining)) {
      throw new Error(`falha simulada na migração que contém "${this.failOnMigrationContaining}"`);
    }
    this.executedMigrations.push(sql);
    for (const match of sql.matchAll(/CREATE TABLE IF NOT EXISTS (\w+)/gi)) this.tables.add(match[1]);
    return [];
  }
}
