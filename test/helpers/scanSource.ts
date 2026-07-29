import { ScanSource } from "../../src/core/scanSource.js";

/** Constrói uma fonte de scan sobre um diretório de fixtures. */
export function sourceOf(dir: string): Promise<ScanSource> {
  return ScanSource.create(dir);
}

/** Constrói uma fonte a partir de conteúdo em memória — parsers testados sem tocar o disco. */
export function inMemorySource(files: Record<string, string>): ScanSource {
  return ScanSource.fromFiles(Object.entries(files).map(([relPath, content]) => ({ relPath, content })));
}
