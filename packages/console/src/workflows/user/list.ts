import { users } from "@aspen-os/platform/server/db-schemas";
import { asc } from "drizzle-orm";
import { z } from "zod";

import { PlatformUserFiltersSchema } from "#/types";
import { Workflow } from "#/utils/workflow";

export const listUsers = Workflow.name("user.list")
	.input(
		z.object({
			filters: z.optional(PlatformUserFiltersSchema),
		}),
	)
	.auth({ action: "read", resource: "user" })
	.handler(async (input, ctx) =>
		ctx.step.run("query", async () => {
			const parsed = input.filters ?? {};
			return ctx.dbUnit.db
				.select({
					createdAt: users.createdAt,
					email: users.email,
					id: users.id,
					name: users.name,
					updatedAt: users.updatedAt,
				})
				.from(users)
				.orderBy(asc(users.name))
				.limit(parsed.limit ?? 50)
				.offset(parsed.offset ?? 0);
		}),
	);
