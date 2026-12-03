import { z } from "zod";

import { LimitSchema, NameSchema, OffsetSchema } from "#/schemas/primitives";

export const CreateUserSchema = z.object({
	email: z.string(),
	name: NameSchema,
	password: z.string(),
});
export type CreateUserInput = z.infer<typeof CreateUserSchema>;
export const UpdateUserSchema = z.object({
	name: z.optional(NameSchema),
});
export type UpdateUserInput = z.infer<typeof UpdateUserSchema>;
export const UserFiltersSchema = z.object({
	limit: LimitSchema,
	offset: OffsetSchema,
});
export type UserFilters = z.infer<typeof UserFiltersSchema>;
