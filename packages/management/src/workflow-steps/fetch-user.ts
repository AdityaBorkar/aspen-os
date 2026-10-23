import { WorkflowStep } from "@aspen-os/platform/server";
import { users } from "@aspen-os/platform/server/db-schemas";
import { eq } from "drizzle-orm";
import { object } from "valibot";

import { serviceProviderUser } from "#/db-schemas";
import { IdSchema } from "#/types";

export const fetchUserStep = WorkflowStep.name("fetch-user")
	.input(object({ id: IdSchema }))
	.handler(async (input, ctx) => {
		const [result] = await ctx.db
			.select({
				createdAt: users.createdAt,
				email: users.email,
				id: users.id,
				name: users.name,
				role: users.role,
				spId: serviceProviderUser.service_provider_id,
				updatedAt: users.updatedAt,
			})
			.from(users)
			.leftJoin(serviceProviderUser, eq(serviceProviderUser.user_id, users.id))
			.where(eq(users.id, input.id))
			.limit(1);

		if (!result) {
			throw new Error(`Platform user with id "${input.id}" not found.`);
		}

		return { ...result, spId: result.spId ?? null };
	});
