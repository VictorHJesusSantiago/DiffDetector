import { describe, expect, it } from "vitest";
import { calculateCoverageScore, compareFacts } from "../src/core/driftEngine.js";
import { levenshteinDistance, levenshteinWithin } from "../src/core/levenshtein.js";
import type { CodeFacts, DocFacts, ExtraCodeResource } from "../src/core/types.js";

const emptyDocFacts: DocFacts = { endpoints: [], envVars: [] };
const emptyCodeFacts: CodeFacts = { endpoints: [], envVars: [] };

describe("compareFacts — subjects que contêm '::'", () => {
  const grpcResource: ExtraCodeResource = {
    kind: "GRPC_METHOD",
    subject: "pedidos::v1::OrderService.CreateOrder",
    file: "service.proto",
    line: 7,
  };

  it("preserva o subject inteiro do recurso não documentado", () => {
    const report = compareFacts(emptyCodeFacts, emptyDocFacts, "code", "docs", {
      extraCodeResources: [grpcResource],
    });

    const finding = report.findings.find((f) => f.type === "RECURSO_NAO_DOCUMENTADO");
    expect(finding?.subject).toBe("[GRPC_METHOD] pedidos::v1::OrderService.CreateOrder");
    expect(finding?.message).toContain("pedidos::v1::OrderService.CreateOrder");
  });

  it("permite suprimir esse achado pela ignore list", () => {
    const report = compareFacts(emptyCodeFacts, emptyDocFacts, "code", "docs", {
      extraCodeResources: [grpcResource],
      ignoreList: [
        { type: "RECURSO_NAO_DOCUMENTADO", subject: "[GRPC_METHOD] pedidos::v1::OrderService.CreateOrder" },
      ],
    });
    expect(report.findings).toHaveLength(0);
  });

  it("não confunde recursos de kinds diferentes com o mesmo subject", () => {
    const report = compareFacts(emptyCodeFacts, emptyDocFacts, "code", "docs", {
      extraCodeResources: [
        { kind: "TABELA_BANCO", subject: "orders", file: "schema.sql", line: 1 },
        { kind: "QUEUE_TOPICO", subject: "orders", file: "worker.js", line: 2 },
      ],
      extraDocResources: [
        { kind: "TABELA_BANCO", subject: "orders", file: "README.md", line: 1, context: "tabela `orders`" },
      ],
    });

    const subjects = report.findings.filter((f) => f.type === "RECURSO_NAO_DOCUMENTADO").map((f) => f.subject);
    expect(subjects).toEqual(["[QUEUE_TOPICO] orders"]);
  });
});

describe("calculateCoverageScore", () => {
  it("devolve 100% quando o código não tem nenhum assunto rastreável", () => {
    expect(calculateCoverageScore(0, [])).toBe(100);
  });

  it("conta apenas os tipos 'existe no código e não está documentado'", () => {
    const findings = [
      { type: "ENDPOINT_NAO_DOCUMENTADO" },
      { type: "ENV_VAR_NAO_DOCUMENTADA" },
      { type: "ENDPOINT_REMOVIDO" },
    ];
    expect(calculateCoverageScore(4, findings)).toBe(50);
  });

  it("nunca devolve percentual negativo", () => {
    const findings = Array.from({ length: 10 }, () => ({ type: "ENDPOINT_NAO_DOCUMENTADO" }));
    expect(calculateCoverageScore(2, findings)).toBe(0);
  });
});

describe("levenshteinWithin", () => {
  const pairs: Array<[string, string]> = [
    ["/api/users/:id", "/api/user/:id"],
    ["/a", "/b"],
    ["", "abc"],
    ["igual", "igual"],
    ["/api/orders", "/api/orders/:id/items"],
  ];

  it("concorda com a distância exata sempre que ela cabe no limite", () => {
    for (const [a, b] of pairs) {
      const exact = levenshteinDistance(a, b);
      const limited = levenshteinWithin(a, b, 3);
      if (exact <= 3) expect(limited).toBe(exact);
      else expect(limited).toBeGreaterThan(3);
    }
  });

  it("corta pela diferença de comprimento sem calcular a matriz", () => {
    expect(levenshteinWithin("/a", "/a".padEnd(500, "x"), 3)).toBe(4);
  });
});
