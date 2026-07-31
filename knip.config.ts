import type { KnipConfig } from "knip";

const config: KnipConfig = {
    entry: [
        "./src/app/bootstrap.tsx",
        "./src/native/bootstrap.ts",
        "./packages/**/index.ts",
        "./shared/**/index.ts",
        "./tools/**/*.{ts,tsx}",
    ],
    commitlint: false,
};

export default config;
