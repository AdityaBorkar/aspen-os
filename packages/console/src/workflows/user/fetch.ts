import { users } from "@aspen-os/platform/server/db-schemas";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { IdSchema } from "#/types";
import { Workflow } from "#/utils/workflow";

export const fetchUser = Workflow.name("user.fetch")
	.input(z.object({ id: IdSchema }))
	.auth({ action: "read", resource: "user" })
	.handler(async (input, ctx) => {
		const [result] = await ctx.dbUnit.db
			.select({
				createdAt: users.createdAt,
				email: users.email,
				id: users.id,
				name: users.name,
				updatedAt: users.updatedAt,
			})
			.from(users)
			.where(eq(users.id, input.id))
			.limit(1);
		if (!result) {
			throw new Error(`Platform user with id "${input.id}" not found.`);
		}
		return result;
	});
