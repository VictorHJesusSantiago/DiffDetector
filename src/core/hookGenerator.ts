function shellQuote(value: string): string {
  return "'" + value.replace(/'/g, "'\\''") + "'";
}

export function generatePreCommitHook(codeDir: string, docsDir: string): string {
  return `#!/bin/sh
# Gerado por doc-drift-detector (drift init-hook).
# Bloqueia o commit se houver drift entre código e documentação.
npx drift scan --code ${shellQuote(codeDir)} --docs ${shellQuote(docsDir)} --no-save --fail-on-drift
exit $?
`;
}
