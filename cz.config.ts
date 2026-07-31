import type { Config } from "cz-git";

const config: Config = {
    types: [
        { value: "feat", name: "feat: introduces a new feature" },
        { value: "fix", name: "fix: fixes a bug" },
        { value: "docs", name: "docs: updates documentation only" },
        { value: "style", name: "style: changes code formatting without affecting behavior" },
        { value: "refactor", name: "refactor: restructures code without changing behavior" },
        { value: "perf", name: "perf: improves performance" },
        { value: "security", name: "security: addresses security vulnerabilities and hardening" },
        { value: "test", name: "test: adds or updates tests" },
        { value: "build", name: "build: changes build system or dependencies" },
        { value: "ci", name: "ci: updates continuous integration configuration" },
        { value: "chore", name: "chore: performs routine maintenance tasks" },
        { value: "revert", name: "revert: reverts a previous commit" },
    ],

    scopes: [
        // Applications
        { name: "app" }, // for app logic app, validation, ...etc
        { name: "native" }, // for native logic app, validation, ...etc
        { name: "shared" },

        // Features app layer
        { name: "ui" },
        { name: "styles" },

        // Platform native
        { name: "database" },
        { name: "ipc" },
        { name: "preload" },

        // Tooling
        { name: "build" },
        { name: "electron" },
        { name: "vite" },
        { name: "eslint" },

        // Testing
        { name: "e2e" },
        { name: "e2e:components" },

        // Project
        { name: "scripts" },
        { name: "tools" },
    ],

    messages: {
        type: "Select the type of change that this commit introduces:",
        scope: "Choose the scope that best represents the affected area:",
        customScope: "Enter a custom scope:",
        subject: "Provide a concise, imperative summary of the change:",
        body: "Provide additional context and explain the motivation behind this change:",
        breaking: "Describe the breaking changes:",
        footerPrefixesSelect: "Select the footer prefix:",
        customFooterPrefix: "Enter a custom footer prefix:",
        footer: "Add references, issue numbers, or additional metadata:",
        confirmCommit: "Are you sure you want to proceed with the commit?",
    },

    issuePrefixes: [
        {
            value: "Signed-off-by:",
            name: "Signed-off-by: add commit signature",
        },
    ],

    allowCustomScopes: true,
    allowBreakingChanges: ["feat", "fix", "refactor", "security"],
};

export default config;
