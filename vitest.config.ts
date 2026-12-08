import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  resolve: {
    alias: {
      "@smart-lab-os/core": path.resolve(__dirname, "packages/core/src/index.ts"),
      "@smart-lab-os/simulation": path.resolve(__dirname, "packages/simulation/src/index.ts"),
      "@smart-lab-os/validation": path.resolve(__dirname, "packages/validation/src/index.ts"),
      "@smart-lab-os/experiments": path.resolve(__dirname, "packages/experiments/src/index.ts"),
      "@smart-lab-os/api-client": path.resolve(__dirname, "packages/api-client/src/index.ts"),
      "@smart-lab-os/ai": path.resolve(__dirname, "packages/ai/src/index.ts"),
      "@smart-lab-os/visualisation": path.resolve(__dirname, "packages/visualisation/src/index.ts"),
      "@smart-lab-os/design-tokens": path.resolve(__dirname, "packages/design-tokens/src/index.ts")
    }
  },
  test: {
    include: ["tests/unit/**/*.test.ts", "tests/integration/**/*.test.ts"],
    environment: "node"
  }
});
