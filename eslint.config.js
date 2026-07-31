// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import importPlugin from "eslint-plugin-import";
import jsxA11y from "eslint-plugin-jsx-a11y";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import storybook from "eslint-plugin-storybook";
import tseslint from "typescript-eslint";
import preferCn from "./.rules/cn.rule.js";

export default defineConfig([
    globalIgnores(["dist", "dist-electron", ".nx"]),
    {
        files: ["**/*.{ts,tsx,js}"],
        extends: [js.configs.recommended, tseslint.configs.recommended, reactHooks.configs.flat.recommended, reactRefresh.configs.vite],
        settings: {
            "import/resolver": {
                node: true,
                typescript: {
                    alwaysTryTypes: true,
                    project: ["./tsconfig.app.json", "./tsconfig.node.json", "./packages/bot/tsconfig.json"],
                },
            },
        },
        plugins: {
            "jsx-a11y": jsxA11y,
            "import": importPlugin,
            "application-rules": {
                rules: {
                    "prefer-cn": preferCn,
                },
            },
        },
        rules: {
            // 1. Code quality and JavaScript/TypeScript best practice rules
            "no-console": "error",
            "no-debugger": "error",
            "no-var": "error",
            "prefer-const": "error",
            "eqeqeq": ["error", "always"],
            "no-empty-function": "error",
            "semi": ["error", "always"],
            "quotes": ["error", "double"],
            "indent": ["error", 4],
            "comma-dangle": ["error", "always-multiline"],
            "object-curly-spacing": ["error", "always"],
            "array-bracket-spacing": ["error", "never"],
            "arrow-parens": ["error", "always"],
            "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
            "@typescript-eslint/naming-convention": [
                "error",
                {
                    selector: ["class", "interface", "typeParameter", "typeAlias"],
                    format: ["PascalCase"],
                },
                {
                    selector: ["objectLiteralProperty", "objectLiteralMethod"],
                    format: null,
                },
                {
                    selector: ["enum", "enumMember"],
                    format: ["PascalCase"],
                },
                {
                    selector: "parameter",
                    format: ["camelCase"],
                    leadingUnderscore: "allow",
                },
                {
                    selector: "variable",
                    format: ["UPPER_CASE", "PascalCase", "camelCase"],
                    leadingUnderscore: "allow",
                },
                {
                    selector: "function",
                    format: ["camelCase", "PascalCase"],
                },
            ],

            // 2. Configure import rules to enforce the project"s architecture and module boundaries
            "import/order": [
                "error",
                {
                    groups: ["type", ["builtin", "external"], "internal", ["parent", "sibling", "index"]],
                    pathGroups: [
                        {
                            pattern: "@components/**",
                            group: "internal",
                            position: "after",
                        },
                        {
                            pattern: "@styles/**",
                            group: "index",
                            position: "after",
                        },
                    ],
                    pathGroupsExcludedImportTypes: ["builtin"],
                    alphabetize: {
                        order: "asc",
                        caseInsensitive: true,
                    },
                    warnOnUnassignedImports: false,
                },
            ],
            "import/no-unresolved": "error",
            "import/no-duplicates": "error",

            // 3. React-specific rules for components, hooks, JSX, and rendering best practices
            "react/jsx-uses-react": "off",
            "react/react-in-jsx-scope": "off",
            "react/prop-types": "off",
            "react-hooks/rules-of-hooks": "error",
            "react-hooks/exhaustive-deps": "warn",
            "jsx-a11y/anchor-is-valid": "error",

            // 4. Custom project rules enforcing team conventions and coding standards
            "application-rules/prefer-cn": "error",
        },
    },
    ...storybook.configs["flat/recommended"],
]);
