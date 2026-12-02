import { uuidv7 } from "@aspen-os/platform/server";
import { index, pgEnum, pgTable, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

import { SP_STATUS } from "#/utils/constants";

export const serviceProviderStatusEnum = pgEnum("service_provider_status", [
	SP_STATUS.ACTIVE,
	SP_STATUS.INACTIVE,
]);

export const serviceProvider = pgTable(
	"service_provider",
	{
		address: text(),
		created_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
		description: text(),
		email: text(),
		id: uuidv7().primaryKey(),
		logo: text(),
		name: text().notNull(),
		phone: text(),
		slug: text().notNull().unique(),
		status: serviceProviderStatusEnum().notNull().default("active"),
		updated_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
		user_id: text(),
		website: text(),
	},
	(table) => [
		index("idx_service_provider_status").on(table.status),
		uniqueIndex("service_provider_user_unique").on(table.user_id),
	],
);

export type ServiceProvider = typeof serviceProvider.$inferSelect;
export type NewServiceProvider = typeof serviceProvider.$inferInsert;
