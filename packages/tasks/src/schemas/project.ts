import { z } from "zod";

import { ProjectMemberRoleSchema, ProjectStatusSchema } from "#/schemas/enums";
import { IdSchema, NameSchema, ProjectKeySchema } from "#/schemas/utils";

export const CreateProjectSchema = z.object({
	defaultTaskTypeId: z.optional(z.nullable(IdSchema)),
	description: z.optional(z.nullable(z.string())),
	key: ProjectKeySchema,
	leadId: IdSchema,
	name: NameSchema,
	startDate: z.optional(z.date()),
	targetDate: z.optional(z.date()),
});
export type CreateProjectInput = z.infer<typeof CreateProjectSchema>;
const UpdatableProjectSchema = CreateProjectSchema.omit({ leadId: true });
export const UpdateProjectSchema = z.object({
	...UpdatableProjectSchema.partial().shape,
	leadId: z.optional(IdSchema),
	status: z.optional(ProjectStatusSchema),
});
export type UpdateProjectInput = z.infer<typeof UpdateProjectSchema>;
export const ProjectFiltersSchema = z.object({
	leadId: z.optional(IdSchema),
	status: z.optional(ProjectStatusSchema),
});
export type ProjectFilters = z.infer<typeof ProjectFiltersSchema>;
export const CreateProjectMemberSchema = z.object({
	projectId: IdSchema,
	role: z.optional(ProjectMemberRoleSchema),
	userId: IdSchema,
});
export type CreateProjectMemberInput = z.infer<typeof CreateProjectMemberSchema>;
export const UpdateProjectMemberSchema = z.object({
	role: z.optional(ProjectMemberRoleSchema),
});
export type UpdateProjectMemberInput = z.infer<typeof UpdateProjectMemberSchema>;
