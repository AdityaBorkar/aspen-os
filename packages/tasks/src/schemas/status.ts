import { z } from "zod";

import { ProjectMemberRoleSchema, StatusCategorySchema } from "#/schemas/enums";
import { HexColorSchema, IdSchema, IntSchema, NameSchema } from "#/schemas/utils";

export const CreateStatusSchema = z.object({
	category: StatusCategorySchema,
	color: z.optional(z.nullable(HexColorSchema)),
	isDefault: z.optional(z.boolean()),
	isResolved: z.optional(z.boolean()),
	name: NameSchema,
	projectId: z.optional(z.nullable(IdSchema)),
	sortOrder: z.optional(IntSchema),
});
export type CreateStatusInput = z.infer<typeof CreateStatusSchema>;
export const UpdateStatusSchema = CreateStatusSchema.omit({ projectId: true }).partial();
export type UpdateStatusInput = z.infer<typeof UpdateStatusSchema>;
export const CreateStatusTransitionSchema = z.object({
	fromStatusId: IdSchema,
	projectId: IdSchema,
	requiresComment: z.optional(z.boolean()),
	requiresRole: z.optional(z.nullable(ProjectMemberRoleSchema)),
	toStatusId: IdSchema,
});
export type CreateStatusTransitionInput = z.infer<typeof CreateStatusTransitionSchema>;
