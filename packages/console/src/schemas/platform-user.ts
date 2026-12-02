import { z } from "zod";

import { RoleSchema } from "#/schemas/enums";
import { LimitSchema, NameSchema, OffsetSchema } from "#/schemas/utils";

export const CreatePlatformUserSchema = z.object({
	email: z.string(),
	name: NameSchema,
	password: z.string(),
	role: RoleSchema,
	spId: z.optional(z.nullable(z.string())),
});
export type CreatePlatformUserInput = z.infer<typeof CreatePlatformUserSchema>;
export const UpdatePlatformUserSchema = z.object({
	name: z.optional(NameSchema),
	role: z.optional(RoleSchema),
	spId: z.optional(z.nullable(z.string())),
});
export type UpdatePlatformUserInput = z.infer<typeof UpdatePlatformUserSchema>;
export const PlatformUserFiltersSchema = z.object({
	limit: LimitSchema,
	offset: OffsetSchema,
	role: z.optional(RoleSchema),
	spId: z.optional(z.string()),
});
export type PlatformUserFilters = z.infer<typeof PlatformUserFiltersSchema>;
