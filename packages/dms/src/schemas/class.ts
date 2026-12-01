import { z } from "zod";

import { FieldTypeSchema } from "#/schemas/enums";
import { HexColorSchema, NameSchema } from "#/schemas/utils";

export const FileNamingSchema = z
	.string()
	.max(500, "File naming schema must be at most 500 characters");
export const FieldKeySchema = z
	.string()
	.max(100, "Field name must be at most 100 characters")
	.refine((val) => val.length > 0, "Field name is required");
export const LabelSchema = z
	.string()
	.max(100, "Label must be at most 100 characters")
	.refine((val) => val.length > 0, "Label is required");
export const CreateClassSchema = z.object({
	color: z.optional(z.nullable(z.union([HexColorSchema, z.string()]))),
	createdBy: z.string(),
	description: z.optional(z.nullable(z.string())),
	fileNamingSchema: z.optional(z.nullable(FileNamingSchema)),
	icon: z.optional(z.nullable(z.string())),
	name: NameSchema,
	retentionDays: z.optional(z.nullable(z.number().int())),
});
export type CreateClassInput = z.infer<typeof CreateClassSchema>;
export const UpdateClassSchema = z.object({
	color: z.optional(z.nullable(z.union([HexColorSchema, z.string()]))),
	description: z.optional(z.nullable(z.string())),
	fileNamingSchema: z.optional(z.nullable(FileNamingSchema)),
	icon: z.optional(z.nullable(z.string())),
	name: z.optional(NameSchema),
	retentionDays: z.optional(z.nullable(z.number().int())),
});
export type UpdateClassInput = z.infer<typeof UpdateClassSchema>;
export const ClassFiltersSchema = z.object({
	activeOnly: z.optional(z.boolean()),
	search: z.optional(z.string()),
});
export type ClassFilters = z.infer<typeof ClassFiltersSchema>;
export const CreateClassFieldSchema = z.object({
	classId: z.string(),
	defaultValue: z.optional(z.nullable(z.string())),
	includeInSearch: z.optional(z.boolean()).default(true),
	isRequired: z.optional(z.boolean()).default(false),
	label: LabelSchema,
	name: FieldKeySchema,
	options: z.optional(z.nullable(z.array(z.string()))),
	sortOrder: z.optional(z.number().int()).default(0),
	type: FieldTypeSchema,
});
export type CreateClassFieldInput = z.infer<typeof CreateClassFieldSchema>;
export const UpdateClassFieldSchema = z.object({
	defaultValue: z.optional(z.nullable(z.string())),
	includeInSearch: z.optional(z.boolean()),
	isRequired: z.optional(z.boolean()),
	label: z.optional(LabelSchema),
	options: z.optional(z.nullable(z.array(z.string()))),
	sortOrder: z.optional(z.number().int()),
});
export type UpdateClassFieldInput = z.infer<typeof UpdateClassFieldSchema>;
export const ArchiveClassSchema = z.object({
	classId: z.string(),
});
export type ArchiveClassInput = z.infer<typeof ArchiveClassSchema>;
