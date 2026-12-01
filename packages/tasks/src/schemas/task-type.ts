import { z } from "zod";

import { HexColorSchema, IdSchema, NameSchema } from "#/schemas/utils";

export const CreateTaskTypeSchema = z.object({
	color: z.optional(z.nullable(HexColorSchema)),
	icon: z.optional(z.nullable(z.string())),
	isDefault: z.optional(z.boolean()),
	name: NameSchema,
	projectId: z.optional(z.nullable(IdSchema)),
});
export type CreateTaskTypeInput = z.infer<typeof CreateTaskTypeSchema>;
export const UpdateTaskTypeSchema = CreateTaskTypeSchema.omit({ projectId: true }).partial();
export type UpdateTaskTypeInput = z.infer<typeof UpdateTaskTypeSchema>;
export const CreateLabelSchema = z.object({
	color: z.optional(z.nullable(HexColorSchema)),
	name: NameSchema,
	projectId: z.optional(z.nullable(IdSchema)),
});
export type CreateLabelInput = z.infer<typeof CreateLabelSchema>;
export const UpdateLabelSchema = CreateLabelSchema.omit({ projectId: true }).partial();
export type UpdateLabelInput = z.infer<typeof UpdateLabelSchema>;
