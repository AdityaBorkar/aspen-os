import { CreatePlatformUserSchema } from "#/types";
import { Workflow } from "#/utils/workflow";
import { fetchUser } from "#/workflows/user/fetch";

export const createUser = Workflow.name("user.create")
	.input(CreatePlatformUserSchema)
	.auth({ action: "create", resource: "user" })
	.handler(async (input, ctx) => {
		const createdUser = await ctx.step.run("create-auth-user", async () =>
			ctx.auth.rest.user.create({
				email: input.email,
				name: input.name,
				password: input.password,
			}),
		);
		const user = await ctx.runWorkflow(
			fetchUser,
			{ id: createdUser.id },
			{ stepName: "fetch-created" },
		);
		await ctx.notify({
			action: "CREATED",
			entityId: user.id,
			entityType: "PLATFORM_USER",
			newData: { email: user.email },
		});
		return user;
	});
