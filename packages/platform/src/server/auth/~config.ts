import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import { createBetterAuthService } from "./unit";

const pool = postgres({ database: "postgresql://username:password@localhost:4321/stub" });

const db = drizzle({ client: pool });

// Stub file only for DB Schema Generation — db is never used at runtime.
export const auth = createBetterAuthService({}, db, {});
