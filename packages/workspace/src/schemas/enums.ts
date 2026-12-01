import { z } from "zod";

import {
	DRAFT_STATUS,
	EMBED_KIND,
	FILTER_VIEW_ACCESS,
	FILTER_VIEW_DOMAIN,
	FILTER_VIEW_TYPE,
	RANGE_PRESET,
	SCHEDULE_FORMAT,
	WIDGET_AGGREGATION,
	WIDGET_TYPE,
	WORKSPACE_ACCESS,
	WORKSPACE_ITEM_TYPE,
} from "#/utils/constants";

export const WorkspaceAccessSchema = z.enum(Object.values(WORKSPACE_ACCESS));
export const DraftStatusSchema = z.enum(Object.values(DRAFT_STATUS));
export const WidgetTypeSchema = z.enum(Object.values(WIDGET_TYPE));
export const WidgetAggregationSchema = z.enum(Object.values(WIDGET_AGGREGATION));
export const EmbedKindSchema = z.enum(Object.values(EMBED_KIND));
export const WorkspaceItemTypeSchema = z.enum(Object.values(WORKSPACE_ITEM_TYPE));
export const RangePresetSchema = z.enum(Object.values(RANGE_PRESET));
export const ScheduleFormatSchema = z.enum(Object.values(SCHEDULE_FORMAT));
export const FilterViewAccessSchema = z.enum(Object.values(FILTER_VIEW_ACCESS));
export const FilterViewTypeSchema = z.enum(Object.values(FILTER_VIEW_TYPE));
export {
	DRAFT_STATUS,
	EMBED_KIND,
	FILTER_VIEW_ACCESS,
	FILTER_VIEW_DOMAIN,
	FILTER_VIEW_TYPE,
	RANGE_PRESET,
	SCHEDULE_FORMAT,
	WIDGET_AGGREGATION,
	WIDGET_TYPE,
	WORKSPACE_ACCESS,
	WORKSPACE_ITEM_TYPE,
};
