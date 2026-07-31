import "dotenv/config";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { env } from "./env.config";

const client = createClient({ url: env.DATABASE_URL });
const database = drizzle({ client });

export { database };
