import { z } from "zod";

import { TaskPrioritySchema } from "#/schemas/enums";
import { IdSchema, IntSchema, TitleSchema } from "#/schemas/utils";

export const CreateTaskSchema = z.object({
	description: z.optional(z.nullable(z.string())),
	dueDate: z.optional(z.date()),
	estimatedHours: z.optional(z.nullable(z.number())),
	labels: z.optional(z.array(z.string())),
	// Preassigned display number (`KEY-SEQ`) and sequence. When both are
	// present the project-counter increment is skipped — split deployments
	// reserve the number against the control plane first (see
	// `project.reserve-task-number`), because the tenant database cannot see
	// `task_project`. Omitted in single-DB deployments (generated inline).
	number: z.optional(z.nullable(z.string())),
	parentId: z.optional(z.nullable(IdSchema)),
	priority: z.optional(TaskPrioritySchema),
	projectId: IdSchema,
	reporterId: IdSchema,
	startDate: z.optional(z.date()),
	statusId: IdSchema,
	taskNumber: z.optional(z.nullable(IntSchema)),
	title: TitleSchema,
	typeId: z.optional(z.nullable(IdSchema)),
});
export type CreateTaskInput = z.infer<typeof CreateTaskSchema>;
export const UpdateTaskSchema = CreateTaskSchema.omit({
	projectId: true,
	reporterId: true,
}).partial();
export type UpdateTaskInput = z.infer<typeof UpdateTaskSchema>;
export const TaskFiltersSchema = z.object({
	assigneeId: z.optional(IdSchema),
	isArchived: z.optional(z.boolean()),
	label: z.optional(z.string()),
	parentId: z.optional(z.nullable(IdSchema)),
	priority: z.optional(TaskPrioritySchema),
	projectId: z.optional(IdSchema),
	reporterId: z.optional(IdSchema),
	search: z.optional(z.string()),
	statusId: z.optional(IdSchema),
	typeId: z.optional(IdSchema),
});
export type TaskFilters = z.infer<typeof TaskFiltersSchema>;
export const BulkUpdateTaskSchema = z.object({
	ids: z.array(IdSchema).min(1, "At least one id is required"),
	patch: UpdateTaskSchema,
});
export type BulkUpdateTaskInput = z.infer<typeof BulkUpdateTaskSchema>;
export const AssignTaskSchema = z.object({
	assignedBy: IdSchema,
	isLead: z.optional(z.boolean()),
	taskId: IdSchema,
	userId: IdSchema,
});
export type AssignTaskInput = z.infer<typeof AssignTaskSchema>;
