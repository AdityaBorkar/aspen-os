import type { PostgresDatabase } from "drizzle-orm/postgres";

/** Transaction object yielded by `PostgresDatabase.transaction()`. */
export type AnnouncementTransaction = Parameters<Parameters<PostgresDatabase["transaction"]>[0]>[0];

/** Any database handle a workflow helper accepts: the request db or a transaction. */
export type Db = PostgresDatabase | AnnouncementTransaction;
