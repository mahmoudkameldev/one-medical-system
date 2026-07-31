import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
    out: "./.drizzle",
    schema: "./src/native/database/tables/*",
    dialect: "sqlite",
    dbCredentials: {
        url: process.env.DATABASE_URL!,
    },
    verbose: true,
    strict: true,
});
