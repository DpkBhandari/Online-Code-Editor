import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores(["dist", "node_modules"]),
  {
    files: ["**/*.{js,jsx}"],
    extends: [js.configs.recommended, reactHooks.configs["recommended-latest"]],
    languageOptions: {
      ecmaVersion: "latest",
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
        sourceType: "module",
      },
    },
    rules: {
      "no-unused-vars": ["error", { varsIgnorePattern: "^[A-Z_]" }],
      "no-console": "warn", // Warn if console.log left in code
      "no-debugger": "error", // Disallow debugger in prod
      "react-hooks/exhaustive-deps": "error", // Hooks dependencies check
      eqeqeq: ["error", "always"], // Use === instead of ==
      curly: ["error", "all"], // Require curly braces
    },
  },
]);
