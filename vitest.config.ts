import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["test/**/*.test.ts"],
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
      include: ["src/**/*.ts"],
      exclude: ["src/cli/**"],
      thresholds: {
        lines: 88,
        functions: 88,
        branches: 76,
        statements: 86,
      },
    },
  },
});
