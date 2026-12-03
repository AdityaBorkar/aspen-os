import { members } from "@aspen-os/platform/server/db-schemas";

import { AddOrganizationMemberSchema } from "#/schemas/tenant-member";
import { Workflow } from "#/utils/workflow";
import { fetchOrganizationMember } from "#/workflows/user/member/fetch";

/**
 * Add a user to an organization. Pass `userId` for an existing platform user,
 * or `email`/`name`/`password` to create the user first (rolled back if the
 * membership insert fails).
 */
export const addOrganizationMember = Workflow.name("user.member.add")
	.input(AddOrganizationMemberSchema)
	.auth({ action: "update", resource: "organization" })
	.handler(async (input, ctx) => {
		let { userId } = input;
		let createdUserId: string | null = null;
		if (!userId) {
			const { email, name, password } = input;
			if (!email || !name || !password) {
				throw new Error("Provide userId or email, name, and password for a new user.");
			}
			const createdUser = await ctx.step.run("create-auth-user", async () =>
				ctx.auth.rest.user.create({ email, name, password }),
			);
			userId = createdUser.id;
			createdUserId = userId;
		}
		const memberUserId = userId;

		const memberId = crypto.randomUUID();
		try {
			await ctx.step.run("add-member", async () => {
				await ctx.dbUnit.db.insert(members).values({
					createdAt: new Date(),
					id: memberId,
					organizationId: input.organizationId,
					role: input.role,
					userId: memberUserId,
				});
			});
		} catch (error) {
			if (createdUserId) {
				const removeId = createdUserId;
				await ctx.step
					.run("rollback-auth-user", async () => {
						await ctx.auth.rest.user.remove({ id: removeId });
					})
					.catch((rollbackError) => {
						ctx.log.error(
							"Failed to roll back partially created workspace user",
							rollbackError instanceof Error ? rollbackError : new Error(String(rollbackError)),
							{ userId: removeId },
						);
					});
			}
			throw error;
		}

		const member = await ctx.runWorkflow(
			fetchOrganizationMember,
			{ id: memberId },
			{ stepName: "fetch-created" },
		);
		await ctx.notify({
			action: "CREATED",
			entityId: memberId,
			entityType: "TENANT_MEMBER",
			newData: {
				organizationId: input.organizationId,
				role: input.role,
				userId: memberUserId,
			},
		});
		return member;
	});
