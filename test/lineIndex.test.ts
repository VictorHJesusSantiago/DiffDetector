import { describe, expect, it } from "vitest";
import { LineIndex } from "../src/core/lineIndex.js";

/** Referência: o idioma que o LineIndex substituiu, mantido aqui como oráculo. */
function naiveLineOf(content: string, index: number): number {
  return content.slice(0, index).split("\n").length;
}

describe("LineIndex", () => {
  const content = "linha um\nlinha dois\r\n\nquarta linha com acentuação\nfim";

  it("concorda com o cálculo ingênuo em todos os offsets", () => {
    const index = new LineIndex(content);
    for (let offset = 0; offset <= content.length; offset++) {
      expect(index.lineAt(offset)).toBe(naiveLineOf(content, offset));
    }
  });

  it("devolve o texto da linha sem o terminador, inclusive com CRLF", () => {
    const index = new LineIndex(content);
    expect(index.textAt(1)).toBe("linha um");
    expect(index.textAt(2)).toBe("linha dois");
    expect(index.textAt(3)).toBe("");
    expect(index.textAt(5)).toBe("fim");
  });

  it("trata offsets fora dos limites sem estourar", () => {
    const index = new LineIndex(content);
    expect(index.lineAt(-10)).toBe(1);
    expect(index.lineAt(content.length + 500)).toBe(5);
    expect(index.textAt(0)).toBe("");
    expect(index.textAt(99)).toBe("");
  });

  it("recorta o contexto em 200 caracteres já sem espaços nas bordas", () => {
    const index = new LineIndex(`   ${"x".repeat(500)}   `);
    expect(index.contextAt(10)).toHaveLength(200);
  });

  it("lida com conteúdo vazio", () => {
    const index = new LineIndex("");
    expect(index.lineAt(0)).toBe(1);
    expect(index.textAt(1)).toBe("");
  });
});
