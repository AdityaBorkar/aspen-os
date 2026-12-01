import type { PostgresDatabase } from "drizzle-orm/postgres";

export type AccountingTransaction = Parameters<Parameters<PostgresDatabase["transaction"]>[0]>[0];

export type Db = PostgresDatabase | AccountingTransaction;
