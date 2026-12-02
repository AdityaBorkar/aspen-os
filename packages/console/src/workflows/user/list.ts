import { Workflow } from "@aspen-os/platform/server";
import { users } from "@aspen-os/platform/server/db-schemas";
import { and, asc, eq } from "drizzle-orm";
import type { SQL } from "drizzle-orm";
import { z } from "zod";

import { serviceProvider } from "#/db-schemas";
import { PlatformUserFiltersSchema } from "#/types";

export const listUsers = Workflow.name("user.list")
	.input(
		z.object({
			filters: z.optional(PlatformUserFiltersSchema),
		}),
	)
	.handler(async (input, ctx) =>
		ctx.step.run("query", async () => {
			const parsed = input.filters ?? {};
			const conditions: SQL[] = [];
			if (parsed.role) {
				conditions.push(eq(users.role, parsed.role));
			}
			if (parsed.spId) {
				conditions.push(eq(serviceProvider.id, parsed.spId));
			}
			const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
			return ctx.db
				.select({
					createdAt: users.createdAt,
					email: users.email,
					id: users.id,
					name: users.name,
					role: users.role,
					spId: serviceProvider.id,
					updatedAt: users.updatedAt,
				})
				.from(users)
				.leftJoin(serviceProvider, eq(serviceProvider.user_id, users.id))
				.where(whereClause)
				.orderBy(asc(users.name))
				.limit(parsed.limit ?? 50)
				.offset(parsed.offset ?? 0);
		}),
	);
