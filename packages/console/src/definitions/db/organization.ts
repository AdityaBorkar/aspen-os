import type { JsonValue } from "@aspen-os/platform/server";
import { organizations } from "@aspen-os/platform/server/db-schemas";
import { index, jsonb, pgEnum, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const organizationStatusEnum = pgEnum("tenant_status", [
	"active",
	"churned",
	"onboarding",
	"suspended",
]);

/**
 * Control-plane companion to a better-auth `organization` row, sharing its
 * primary key 1:1. Holds what better-auth does not: branding, lifecycle
 * status, plan, contractor assignment, and signup/suspension stamps.
 * `name`, `slug`, `logo`, and `createdAt` live on the better-auth organization.
 * `contractor_id` is the assigned contractor's `contractor.id`.
 */
export const organizationCompanion = pgTable(
	"managed_organization",
	{
		branding: jsonb().$type<JsonValue | null>(),
		contractor_id: text(),
		id: text()
			.primaryKey()
			.references(() => organizations.id, { onDelete: "cascade" }),
		plan: text(),
		signup_at: timestamp({ withTimezone: true }).notNull(),
		status: organizationStatusEnum().notNull().default("onboarding"),
		suspended_at: timestamp({ withTimezone: true }),
		suspended_reason: text(),
		updated_at: timestamp({ withTimezone: true }).notNull().defaultNow(),
	},
	(table) => [
		index("idx_managed_organization_status").on(table.status),
		index("idx_managed_organization_contractor").on(table.contractor_id),
		index("idx_managed_organization_plan").on(table.plan),
	],
);

export type OrganizationCompanion = typeof organizationCompanion.$inferSelect;
export type NewOrganizationCompanion = typeof organizationCompanion.$inferInsert;
