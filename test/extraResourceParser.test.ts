import { beforeAll, describe, expect, it } from "vitest";
import {
  parseGraphQLOperations,
  parseGrpcMethods,
  parseQueueTopics,
  parseCliCommands,
  parseWebSocketEvents,
  parseDbTables,
  parseRoles,
  parseAllExtraResources,
} from "../src/parsers/extraResourceParser.js";
import { findDocMentions } from "../src/parsers/mentionParser.js";
import type { ScanSource } from "../src/core/scanSource.js";
import { inMemorySource, sourceOf } from "./helpers/scanSource.js";

let code: ScanSource;
let docs: ScanSource;

beforeAll(async () => {
  [code, docs] = await Promise.all([sourceOf("test/fixtures/extras/code"), sourceOf("test/fixtures/extras/docs")]);
});

describe("extraResourceParser", () => {
  it("extrai operações GraphQL", async () => {
    const ops = await parseGraphQLOperations(code);
    expect(ops.map((o) => o.subject).sort()).toEqual(["Mutation.createOrder", "Query.getUser", "Query.listOrders"]);
  });

  it("extrai métodos gRPC", async () => {
    const methods = await parseGrpcMethods(code);
    expect(methods.map((m) => m.subject).sort()).toEqual(["OrderService.CancelOrder", "OrderService.CreateOrder"]);
  });

  it("extrai tópicos de fila", async () => {
    const topics = await parseQueueTopics(code);
    expect(topics.some((t) => t.subject === "order.created")).toBe(true);
  });

  it("extrai comandos de CLI", async () => {
    const commands = await parseCliCommands(code);
    expect(commands.map((c) => c.subject)).toContain("migrate");
  });

  it("extrai eventos de WebSocket, ignorando eventos nativos", async () => {
    const events = await parseWebSocketEvents(code);
    expect(events.map((e) => e.subject)).toEqual(["orderUpdated"]);
  });

  it("extrai tabelas de banco de migrations SQL", async () => {
    const tables = await parseDbTables(code);
    expect(tables.map((t) => t.subject)).toContain("orders");
  });

  it("extrai roles/permissões", async () => {
    const roles = await parseRoles(code);
    expect(roles.map((r) => r.subject)).toContain("superadmin");
  });
});

describe("findDocMentions", () => {
  it("identifica quais recursos extras foram mencionados na doc e quais não", async () => {
    const resources = await parseAllExtraResources(code);
    const mentions = await findDocMentions(docs, resources);
    const mentionedSubjects = new Set(mentions.map((m) => m.subject));

    expect(mentionedSubjects.has("Query.getUser")).toBe(true);
    expect(mentionedSubjects.has("order.created")).toBe(true);
    expect(mentionedSubjects.has("migrate")).toBe(true);
    expect(mentionedSubjects.has("Mutation.createOrder")).toBe(false);
    expect(mentionedSubjects.has("superadmin")).toBe(false);
  });

  it("registra uma menção por arquivo, e não uma por ocorrência", async () => {
    const source = inMemorySource({
      "README.md": "A tabela orders guarda pedidos. Veja orders de novo, e `orders` mais uma vez.",
    });

    const mentions = await findDocMentions(source, [
      { kind: "TABELA_BANCO", subject: "orders", file: "schema.sql", line: 1 },
    ]);

    expect(mentions).toHaveLength(1);
    expect(mentions[0]).toMatchObject({ subject: "orders", line: 1 });
  });
});
