import { z } from "zod";

import { WorkspaceAccessSchema } from "#/schemas/enums";
import { JsonValueSchema } from "#/schemas/json";
import { NameSchema } from "#/schemas/utils";
import { WidgetPlacementSchema, WidgetSnapshotSchema } from "#/schemas/widget";

export const CreateDashboardSchema = z.object({
	access: z.optional(WorkspaceAccessSchema).default("personal"),
	description: z.optional(z.nullable(z.string())),
	layout: z.optional(z.array(WidgetPlacementSchema)).default([]),
	metadata: z.optional(z.record(z.string(), JsonValueSchema)),
	name: NameSchema,
	ownerId: z.optional(z.string()),
});
export type CreateDashboardInput = z.infer<typeof CreateDashboardSchema>;
export const UpdateDashboardSchema = z.object({
	access: z.optional(WorkspaceAccessSchema),
	description: z.optional(z.nullable(z.string())),
	layout: z.optional(z.array(WidgetPlacementSchema)),
	metadata: z.optional(z.record(z.string(), JsonValueSchema)),
	name: z.optional(NameSchema),
});
export type UpdateDashboardInput = z.infer<typeof UpdateDashboardSchema>;
export const DashboardFiltersSchema = z.object({
	access: z.optional(WorkspaceAccessSchema),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	search: z.optional(z.string()),
});
export type DashboardFilters = z.infer<typeof DashboardFiltersSchema>;
export const DashboardSnapshotSchema = z.object({
	description: z.optional(z.nullable(z.string())),
	metadata: z.optional(z.record(z.string(), JsonValueSchema)),
	name: NameSchema,
});
export type DashboardSnapshot = z.infer<typeof DashboardSnapshotSchema>;
export const DashboardExportSchema = z.object({
	dashboard: DashboardSnapshotSchema,
	layout: z.array(WidgetPlacementSchema),
	widgets: z.array(WidgetSnapshotSchema),
});
export type DashboardExport = z.infer<typeof DashboardExportSchema>;
export const ExportDashboardSchema = z.object({ id: z.string() });
export const ImportDashboardSchema = z.object({
	access: z.optional(WorkspaceAccessSchema),
	dashboard: DashboardSnapshotSchema,
	layout: z.optional(z.array(WidgetPlacementSchema)).default([]),
	widgets: z.array(WidgetSnapshotSchema),
});
export type ImportDashboardInput = z.infer<typeof ImportDashboardSchema>;
