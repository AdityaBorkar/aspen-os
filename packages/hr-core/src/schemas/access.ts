import { z } from "zod";

import { AccessLevelSchema, PermissionActionSchema } from "#/schemas/enums";
import { EmployeeIdSchema, NameSchema, OptionalStringSchema } from "#/schemas/utils";
// HR User
export const CreateHrUserSchema = z.object({
	employeeId: EmployeeIdSchema,
	isActive: z.optional(z.boolean()).default(true),
	userId: z.string().min(1, "User ID is required"),
});
export type CreateHrUserInput = z.infer<typeof CreateHrUserSchema>;
export const UpdateHrUserSchema = z.object({
	...CreateHrUserSchema.omit({ employeeId: true, userId: true }).partial().shape,
	isActive: z.optional(z.boolean()),
});
export type UpdateHrUserInput = z.infer<typeof UpdateHrUserSchema>;
export const HrUserFiltersSchema = z.object({
	...CreateHrUserSchema.pick({ employeeId: true }).partial().shape,
	isActive: z.optional(z.boolean()),
	userId: z.optional(z.string()),
});
export type HrUserFilters = z.infer<typeof HrUserFiltersSchema>;
// Role
export const CreateHrRoleSchema = z.object({
	description: OptionalStringSchema,
	isActive: z.optional(z.boolean()).default(true),
	isSystem: z.optional(z.boolean()).default(false),
	name: NameSchema,
});
export type CreateHrRoleInput = z.infer<typeof CreateHrRoleSchema>;
export const UpdateHrRoleSchema = z.object({
	...CreateHrRoleSchema.omit({ isSystem: true, name: true }).partial().shape,
	isActive: z.optional(z.boolean()),
});
export type UpdateHrRoleInput = z.infer<typeof UpdateHrRoleSchema>;
// Kept explicit: picking the defaulted isActive/isSystem flags would inherit
// their create-time defaults into filter semantics.
export const HrRoleFiltersSchema = z.object({
	isActive: z.optional(z.boolean()),
	isSystem: z.optional(z.boolean()),
	name: z.optional(z.string()),
});
export type HrRoleFilters = z.infer<typeof HrRoleFiltersSchema>;
// Permission
export const CreateHrPermissionSchema = z.object({
	action: PermissionActionSchema,
	description: OptionalStringSchema,
	module: z.string().min(1, "Module is required"),
});
export type CreateHrPermissionInput = z.infer<typeof CreateHrPermissionSchema>;
export const HrPermissionFiltersSchema = z.object({
	...CreateHrPermissionSchema.pick({ action: true, module: true }).partial().shape,
});
export type HrPermissionFilters = z.infer<typeof HrPermissionFiltersSchema>;
// Role-Permission Mapping
export const AssignPermissionSchema = z.object({
	permissionId: z.string().min(1, "Permission ID is required"),
	roleId: z.string().min(1, "Role ID is required"),
});
export type AssignPermissionInput = z.infer<typeof AssignPermissionSchema>;
// User-Role Assignment (Canvas-like context roles with branch scope)
export const AssignRoleSchema = z.object({
	branchId: OptionalStringSchema,
	hrUserId: z.string().min(1, "HR User ID is required"),
	roleId: z.string().min(1, "Role ID is required"),
});
export type AssignRoleInput = z.infer<typeof AssignRoleSchema>;
// Branch Access
export const GrantBranchAccessSchema = z.object({
	accessLevel: z.optional(AccessLevelSchema).default("read_only"),
	branchId: z.string().min(1, "Branch ID is required"),
	hrUserId: z.string().min(1, "HR User ID is required"),
});
export type GrantBranchAccessInput = z.infer<typeof GrantBranchAccessSchema>;
export const UpdateBranchAccessSchema = z.object({
	accessLevel: z.optional(AccessLevelSchema),
});
export type UpdateBranchAccessInput = z.infer<typeof UpdateBranchAccessSchema>;
