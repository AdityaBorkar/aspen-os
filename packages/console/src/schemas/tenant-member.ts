import { z } from "zod";

import { IdSchema, LimitSchema, NameSchema, OffsetSchema } from "#/schemas/utils";

export const TenantMemberRoleSchema = z.enum(["admin", "member"]);
export type TenantMemberRole = z.infer<typeof TenantMemberRoleSchema>;

export const AddOrganizationMemberSchema = z.object({
	email: z.optional(z.string().email("Enter a valid email address")),
	name: z.optional(NameSchema),
	organizationId: IdSchema,
	password: z.optional(z.string().min(8, "Password must be at least 8 characters")),
	role: TenantMemberRoleSchema,
	userId: z.optional(IdSchema),
});
export type AddOrganizationMemberInput = z.infer<typeof AddOrganizationMemberSchema>;

export const UpdateOrganizationMemberSchema = z.object({
	organizationId: IdSchema,
	role: TenantMemberRoleSchema,
	userId: IdSchema,
});
export type UpdateOrganizationMemberInput = z.infer<typeof UpdateOrganizationMemberSchema>;

export const OrganizationMemberKeySchema = z.object({
	organizationId: IdSchema,
	userId: z.string().min(1, "User ID is required"),
});
export type OrganizationMemberKey = z.infer<typeof OrganizationMemberKeySchema>;

export const ListOrganizationMembersSchema = z.object({
	limit: LimitSchema,
	offset: OffsetSchema,
	organizationId: IdSchema,
});
export type ListOrganizationMembersInput = z.infer<typeof ListOrganizationMembersSchema>;

export const ListUserOrganizationsSchema = z.object({
	limit: LimitSchema,
	offset: OffsetSchema,
	userId: IdSchema,
});
export type ListUserOrganizationsInput = z.infer<typeof ListUserOrganizationsSchema>;
