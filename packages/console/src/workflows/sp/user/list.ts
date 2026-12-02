import { Workflow } from "@aspen-os/platform/server";
import { users } from "@aspen-os/platform/server/db-schemas";
import { asc, eq } from "drizzle-orm";
import { z } from "zod";

import { serviceProvider } from "#/db-schemas";
import { IdSchema, LimitSchema, OffsetSchema } from "#/types";
import { requireServiceProvider } from "#/utils/require-sp";

export const listSpUsers = Workflow.name("sp.users")
	.input(
		z.object({
			limit: LimitSchema,
			offset: OffsetSchema,
			spId: IdSchema,
		}),
	)
	.handler(async (input, ctx) => {
		const { spId } = input;
		await requireServiceProvider(ctx, spId);
		return ctx.step.run("query", async () =>
			ctx.db
				.select({
					createdAt: users.createdAt,
					email: users.email,
					id: users.id,
					name: users.name,
					role: users.role,
					spId: serviceProvider.id,
					updatedAt: users.updatedAt,
				})
				.from(serviceProvider)
				.innerJoin(users, eq(serviceProvider.user_id, users.id))
				.where(eq(serviceProvider.id, spId))
				.orderBy(asc(users.name))
				.limit(input.limit ?? 50)
				.offset(input.offset ?? 0),
		);
	});
