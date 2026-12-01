import { z } from "zod";

import {
	EmbedKindSchema,
	RangePresetSchema,
	WidgetAggregationSchema,
	WidgetTypeSchema,
} from "#/schemas/enums";
import { JsonValueSchema } from "#/schemas/json";
import { NameSchema } from "#/schemas/utils";
// Local filter-condition shape for widget datasources. Filter views themselves
// live in `p.workspace.filterViews`; widgets keep only an inline
// filter or a soft `viewId` reference to a filter view.
const WidgetFilterConditionSchema = z.object({
	field: z
		.string()
		.max(255)
		.refine((val) => val.length > 0, "Condition field is required"),
	operator: z
		.string()
		.max(64)
		.refine((val) => val.length > 0, "Condition operator is required"),
	value: z.optional(JsonValueSchema),
});
export type WidgetFilterCondition = z.infer<typeof WidgetFilterConditionSchema>;
export const WidgetRangeSchema = z.object({
	from: z.optional(z.nullable(z.string())),
	preset: RangePresetSchema,
	to: z.optional(z.nullable(z.string())),
});
export type WidgetRange = z.infer<typeof WidgetRangeSchema>;
export const MetricConfigSchema = z.object({
	aggregation: WidgetAggregationSchema,
	field: z.optional(z.string()),
	range: z.optional(WidgetRangeSchema),
});
export type MetricConfig = z.infer<typeof MetricConfigSchema>;
export const BreakdownConfigSchema = z.object({
	field: z.string(),
	limit: z.optional(z.number().int()),
	order: z.optional(z.enum(["asc", "desc"])),
	range: z.optional(WidgetRangeSchema),
});
export type BreakdownConfig = z.infer<typeof BreakdownConfigSchema>;
export const ListConfigSchema = z.object({
	columns: z.optional(z.array(z.string())),
	limit: z.optional(z.number().int()),
	range: z.optional(WidgetRangeSchema),
});
export type ListConfig = z.infer<typeof ListConfigSchema>;
export const EmbedConfigSchema = z.object({
	content: z.string(),
	height: z.optional(z.number()),
	kind: EmbedKindSchema,
});
export type EmbedConfig = z.infer<typeof EmbedConfigSchema>;
export const WidgetConfigSchema = z.union([
	MetricConfigSchema,
	BreakdownConfigSchema,
	ListConfigSchema,
	EmbedConfigSchema,
]);
export type WidgetConfig = z.infer<typeof WidgetConfigSchema>;
// oxlint-disable eslint/id-length
export const WidgetPlacementSchema = z.object({
	h: z.number(),
	w: z.number(),
	widgetId: z.string(),
	x: z.number(),
	y: z.number(),
});
// oxlint-enable eslint/id-length
export type WidgetPlacement = z.infer<typeof WidgetPlacementSchema>;
export const AddWidgetSchema = z.object({
	config: WidgetConfigSchema,
	dashboardId: z.string(),
	domain: z.optional(z.nullable(z.string())),
	filter: z.optional(z.nullable(z.array(WidgetFilterConditionSchema))),
	title: NameSchema,
	type: WidgetTypeSchema,
	viewId: z.optional(z.nullable(z.string())),
});
export type AddWidgetInput = z.infer<typeof AddWidgetSchema>;
export const UpdateWidgetSchema = z.object({
	config: z.optional(WidgetConfigSchema),
	domain: z.optional(z.nullable(z.string())),
	filter: z.optional(z.nullable(z.array(WidgetFilterConditionSchema))),
	title: z.optional(NameSchema),
	type: z.optional(WidgetTypeSchema),
	viewId: z.optional(z.nullable(z.string())),
});
export type UpdateWidgetInput = z.infer<typeof UpdateWidgetSchema>;
export const MoveWidgetSchema = z.object({
	id: z.string(),
	placement: WidgetPlacementSchema,
});
export type MoveWidgetInput = z.infer<typeof MoveWidgetSchema>;
export const RefreshWidgetSchema = z.object({
	error: z.optional(z.nullable(z.string())),
	id: z.string(),
});
export type RefreshWidgetInput = z.infer<typeof RefreshWidgetSchema>;
export const WidgetFiltersSchema = z.object({
	dashboardId: z.string(),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
});
export type WidgetFilters = z.infer<typeof WidgetFiltersSchema>;
export const WidgetSnapshotSchema = z.object({
	config: WidgetConfigSchema,
	domain: z.optional(z.nullable(z.string())),
	filter: z.optional(z.nullable(z.array(WidgetFilterConditionSchema))),
	id: z.optional(z.string()),
	title: NameSchema,
	type: WidgetTypeSchema,
	viewId: z.optional(z.nullable(z.string())),
});
export type WidgetSnapshot = z.infer<typeof WidgetSnapshotSchema>;
