import { allowReExports, typescript, vitest } from "@guillaume-docquier/oxlint"
import { defineConfig } from "oxlint"

export default defineConfig({
  extends: [typescript],
  options: {
    reportUnusedDisableDirectives: "error",
    denyWarnings: true,
  },
  ignorePatterns: ["*.gen.*"],
  overrides: [
    {
      ...allowReExports,
      files: ["**/entry.*.ts"],
    },
    {
      ...vitest,
      files: ["**/*.test.ts"],
    },
  ],
  rules: {
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            regex: "(^|/)entry\\.[^/]+$",
            message: "Import directly from the module that defines the export.",
          },
        ],
      },
    ],
  },
})
