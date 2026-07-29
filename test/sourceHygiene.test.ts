import { readFile } from "node:fs/promises";
import fg from "fast-glob";
import { describe, expect, it } from "vitest";

const SOURCE_GLOBS = ["src/**/*.ts", "test/**/*.ts", "scripts/**/*.mjs"];
const IGNORED = ["**/node_modules/**", "**/dist/**", "test/fixtures/**"];

const TAB = 9;
const LINE_FEED = 10;
const CARRIAGE_RETURN = 13;
const FIRST_PRINTABLE = 32;
const REPLACEMENT_CHAR_CODE = 0xfffd;

/**
 * Tab, LF e CR são os únicos caracteres de controle legítimos em código-fonte.
 *
 * Os códigos são calculados em vez de escritos como escape dentro de uma regex: assim o próprio
 * arquivo de teste não contém nenhum dos caracteres que procura, e o teste vale sobre si mesmo.
 */
const FORBIDDEN_CODES = new Set(
  Array.from({ length: FIRST_PRINTABLE }, (_, code) => code).filter(
    (code) => code !== TAB && code !== LINE_FEED && code !== CARRIAGE_RETURN,
  ),
);

function hasControlChars(text: string): boolean {
  for (let index = 0; index < text.length; index++) {
    if (FORBIDDEN_CODES.has(text.charCodeAt(index))) return true;
  }
  return false;
}

/** U+FFFD aparece quando um arquivo foi lido ou salvo com a codificação errada. */
function hasReplacementChar(text: string): boolean {
  return text.includes(String.fromCharCode(REPLACEMENT_CHAR_CODE));
}

const MERGE_CONFLICT_RE = /^(<{7}|={7}|>{7})\s/m;

async function sourceFiles(): Promise<string[]> {
  return fg(SOURCE_GLOBS, { ignore: IGNORED });
}

async function filesWhere(predicate: (content: string) => boolean): Promise<string[]> {
  const ofensores: string[] = [];
  for (const file of await sourceFiles()) {
    if (predicate(await readFile(file, "utf-8"))) ofensores.push(file);
  }
  return ofensores;
}

/**
 * Higiene do próprio repositório.
 *
 * Um byte NUL literal já entrou duas vezes em template literals usados como separador de chave
 * composta: o código funcionava, mas o arquivo virava "binário" para grep, diff e revisão — um
 * separador invisível é indistinguível de um espaço na leitura. O separador continua sendo NUL,
 * agora escrito como escape explícito, e este teste impede a recaída.
 */
describe("higiene do código-fonte", () => {
  it("não contém caracteres de controle literais", async () => {
    const ofensores = await filesWhere(hasControlChars);
    expect(ofensores, "escreva o caractere como escape, não literalmente").toEqual([]);
  });

  it("não contém caractere de substituição de codificação", async () => {
    const ofensores = await filesWhere(hasReplacementChar);
    expect(ofensores, "indica arquivo salvo com codificação errada; regrave em UTF-8").toEqual([]);
  });

  it("não deixou marcadores de conflito de merge", async () => {
    const ofensores = await filesWhere((content) => MERGE_CONFLICT_RE.test(content));
    expect(ofensores).toEqual([]);
  });
});
