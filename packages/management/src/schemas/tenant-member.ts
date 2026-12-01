import { z } from "zod";

import { IdSchema, NameSchema, SlugSchema } from "#/schemas/utils";

export const TenantMemberRoleSchema = z.enum(["admin", "member"]);
export type TenantMemberRole = z.infer<typeof TenantMemberRoleSchema>;
const TenantMemberPasswordSchema = z.string().min(8, "Password must be at least 8 characters");
const TenantMemberEmailSchema = z.string().email("Enter a valid email address");
export const CreateTenantMemberPayloadSchema = z.object({
	email: TenantMemberEmailSchema,
	name: NameSchema,
	password: TenantMemberPasswordSchema,
	role: TenantMemberRoleSchema,
});
export type CreateTenantMemberPayload = z.infer<typeof CreateTenantMemberPayloadSchema>;
export const UpdateTenantMemberPatchSchema = z.object({
	name: z.optional(NameSchema),
	role: z.optional(TenantMemberRoleSchema),
});
export type UpdateTenantMemberPatch = z.infer<typeof UpdateTenantMemberPatchSchema>;
export const TenantMemberIdPayloadSchema = z.object({
	id: z.string().min(1, "User ID is required"),
});
export type TenantMemberIdPayload = z.infer<typeof TenantMemberIdPayloadSchema>;
export const UpdateTenantMemberPayloadSchema = z.object({
	id: z.string().min(1, "User ID is required"),
	patch: UpdateTenantMemberPatchSchema,
});
export type UpdateTenantMemberPayload = z.infer<typeof UpdateTenantMemberPayloadSchema>;
export const TenantMemberListInputSchema = z.object({
	slug: SlugSchema,
});
export type TenantMemberListInput = z.infer<typeof TenantMemberListInputSchema>;
export const TenantMemberGetInputSchema = z.object({
	id: z.string().min(1, "User ID is required"),
	slug: SlugSchema,
});
export type TenantMemberGetInput = z.infer<typeof TenantMemberGetInputSchema>;
export const CreateTenantMemberInputSchema = z.object({
	email: TenantMemberEmailSchema,
	name: NameSchema,
	password: TenantMemberPasswordSchema,
	role: TenantMemberRoleSchema,
	slug: SlugSchema,
});
export type CreateTenantMemberInput = z.infer<typeof CreateTenantMemberInputSchema>;
export const UpdateTenantMemberInputSchema = z.object({
	id: z.string().min(1, "User ID is required"),
	patch: UpdateTenantMemberPatchSchema,
	slug: SlugSchema,
});
export type UpdateTenantMemberInput = z.infer<typeof UpdateTenantMemberInputSchema>;
export const RemoveTenantMemberInputSchema = z.object({
	id: z.string().min(1, "User ID is required"),
	slug: SlugSchema,
});
export type RemoveTenantMemberInput = z.infer<typeof RemoveTenantMemberInputSchema>;
export const TenantsByUserListInputSchema = z.object({
	userId: IdSchema,
});
export type TenantsByUserListInput = z.infer<typeof TenantsByUserListInputSchema>;
