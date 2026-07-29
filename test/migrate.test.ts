import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { loadMigrations, migrate, migrationStatus } from "../src/db/migrate.js";
import { FakeMigrationDatabase } from "./helpers/fakeMigrationDatabase.js";

async function migrationsDirWith(files: Record<string, string>): Promise<string> {
  const dir = await mkdtemp(join(tmpdir(), "drift-migrations-"));
  for (const [name, sql] of Object.entries(files)) {
    await writeFile(join(dir, name), sql, "utf-8");
  }
  return dir;
}

describe("loadMigrations", () => {
  it("carrega as migrações do projeto em ordem de versão", async () => {
    const migrations = await loadMigrations();
    const versions = migrations.map((migration) => migration.version);

    expect(versions).toEqual([...versions].sort());
    expect(versions).toContain("0001");
    expect(migrations[0].sql).toContain("CREATE TABLE IF NOT EXISTS scans");
  });

  it("recusa arquivo .sql fora do padrão de nomes em vez de ignorá-lo em silêncio", async () => {
    const dir = await migrationsDirWith({ "adiciona_coluna.sql": "SELECT 1;" });
    await expect(loadMigrations(dir)).rejects.toThrow(/não segue o padrão/);
  });

  it("recusa duas migrações com a mesma versão", async () => {
    const dir = await migrationsDirWith({
      "0001_primeira.sql": "SELECT 1;",
      "0001_segunda.sql": "SELECT 2;",
    });
    await expect(loadMigrations(dir)).rejects.toThrow(/duas migrações com a versão 0001/);
  });

  it("ignora arquivos que não são .sql", async () => {
    const dir = await migrationsDirWith({
      "0001_inicial.sql": "SELECT 1;",
      "README.md": "documentação do diretório",
    });

    const migrations = await loadMigrations(dir);
    expect(migrations.map((migration) => migration.name)).toEqual(["0001_inicial.sql"]);
  });
});

describe("migrações do projeto", () => {
  it("a 0002 aplica em bancos existentes as constraints que o CREATE TABLE IF NOT EXISTS ignorava", async () => {
    const migrations = await loadMigrations();
    const constraints = migrations.find((migration) => migration.version === "0002");

    expect(constraints?.sql).toContain("ALTER TABLE findings ADD CONSTRAINT findings_status_valido");
    expect(constraints?.sql).toContain("ALTER TABLE findings ADD CONSTRAINT findings_severidade_valida");
    // NOT VALID + VALIDATE evita segurar ACCESS EXCLUSIVE durante a varredura da tabela.
    expect(constraints?.sql).toContain("NOT VALID");
    expect(constraints?.sql).toContain("VALIDATE CONSTRAINT");
  });

  it("cada migração é idempotente por construção ou protegida pelo controle de versão", async () => {
    const migrations = await loadMigrations();
    for (const migration of migrations) {
      const criaObjetoSemGuarda =
        /CREATE (TABLE|INDEX)(?! IF NOT EXISTS)/i.test(migration.sql) &&
        !/CREATE (TABLE|INDEX) IF NOT EXISTS/i.test(migration.sql);
      expect(criaObjetoSemGuarda, `${migration.name} cria objeto sem IF NOT EXISTS`).toBe(false);
    }
  });
});

describe("migrate — runner", () => {
  it("aplica todas as migrações em um banco vazio, na ordem", async () => {
    const db = new FakeMigrationDatabase();

    const result = await migrate(db);

    expect(result.baselined).toBe(false);
    expect(result.applied).toEqual(["0001_schema_inicial.sql", "0002_constraints_e_indices.sql"]);
    expect(db.appliedVersions).toEqual(["0001", "0002"]);
    expect(db.hasTable("scans")).toBe(true);
  });

  it("é idempotente: a segunda execução não aplica nada", async () => {
    const db = new FakeMigrationDatabase();
    await migrate(db);
    db.executedMigrations.length = 0;

    const segunda = await migrate(db);

    expect(segunda.applied).toEqual([]);
    expect(segunda.skipped).toHaveLength(2);
    expect(db.executedMigrations).toEqual([]);
  });

  it("registra baseline em banco pré-existente sem reexecutar o DDL inicial", async () => {
    // Banco criado pelo schema.sql antigo: tem as tabelas, não tem schema_migrations.
    const db = new FakeMigrationDatabase(["scans", "findings"]);

    const result = await migrate(db);

    expect(result.baselined).toBe(true);
    expect(result.applied).toEqual(["0002_constraints_e_indices.sql"]);
    expect(db.appliedVersions).toEqual(["0001", "0002"]);
    // A 0001 foi apenas marcada; só a 0002 rodou de fato.
    expect(db.executedMigrations).toHaveLength(1);
    expect(db.executedMigrations[0]).toContain("findings_status_valido");
  });

  it("toma o advisory lock antes de inspecionar o estado do schema", async () => {
    const db = new FakeMigrationDatabase();
    await migrate(db);

    const lockIndex = db.executedStatements.findIndex((s) => s.startsWith("SELECT pg_advisory_xact_lock"));
    const inspecaoIndex = db.executedStatements.findIndex((s) => s.startsWith("SELECT to_regclass"));
    expect(lockIndex).toBeGreaterThanOrEqual(0);
    expect(lockIndex).toBeLessThan(inspecaoIndex);
  });

  it("desfaz tudo quando uma migração falha no meio", async () => {
    const db = new FakeMigrationDatabase();
    db.failOnMigrationContaining = "findings_status_valido";

    await expect(migrate(db)).rejects.toThrow(/falha simulada/);

    expect(db.executedStatements).toContain("ROLLBACK");
    // Nem sequer a 0001, aplicada antes da que falhou, fica registrada.
    expect(db.appliedVersions).toEqual([]);
  });

  it("migrationStatus reporta pendências antes de qualquer migração", async () => {
    const db = new FakeMigrationDatabase();

    const antes = await migrationStatus(db);
    expect(antes.every((row) => row.pending)).toBe(true);
    expect(antes.every((row) => row.appliedAt === null)).toBe(true);

    await migrate(db);

    const depois = await migrationStatus(db);
    expect(depois.every((row) => !row.pending)).toBe(true);
    expect(depois.every((row) => row.appliedAt !== null)).toBe(true);
  });
});
