import type { UserConfig } from "@commitlint/types";

const config: UserConfig = {
    extends: ["@commitlint/config-conventional"],
    rules: {
        "header-case": [2, "always", "lowercase"],
        "header-trim": [2, "always"],
        "type-empty": [2, "never"],
        "scope-empty": [2, "never"],
        "subject-empty": [2, "never"],
        "subject-max-length": [2, "always", 30],
        "body-case": [2, "always", "lowercase"],
        "body-empty": [2, "never"],
        "body-full-stop": [2, "always", "."],
        "body-max-length": [2, "always", 72],
        "body-leading-blank": [2, "always"],
        "breaking-change-exclamation-mark": [2, "always", "uppercase"],
        "footer-empty": [2, "never"],
        "footer-leading-blank": [2, "always"],
        "signed-off-by": [2, "always", "Signed-off-by:"],
    },
};

export default config;
