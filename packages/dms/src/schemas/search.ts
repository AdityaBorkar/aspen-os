import { z } from "zod";

import { FileViewSortSchema } from "#/schemas/file-view";

export const SearchScopeSchema = z.enum(["all", "my_files", "shared_with_me"]);
export const SearchSortOrderSchema = z.enum(["asc", "desc"]);
export const DateRangeSchema = z.object({
	end: z.optional(z.string()),
	start: z.optional(z.string()),
});
export const SizeRangeSchema = z.object({
	max: z.optional(z.number()),
	min: z.optional(z.number()),
});
export const SearchOptionsSchema = z.object({
	classId: z.optional(z.string()),
	contentType: z.optional(z.string()),
	dateRange: z.optional(DateRangeSchema),
	labels: z.optional(z.array(z.string())),
	limit: z.optional(z.number()).default(50),
	offset: z.optional(z.number()).default(0),
	scope: z.optional(z.string()).default("my_files"),
	sizeRange: z.optional(SizeRangeSchema),
	sort: z.optional(z.array(FileViewSortSchema)),
	status: z.optional(z.string()),
});
export type SearchOptions = z.infer<typeof SearchOptionsSchema>;
export const QuickSearchSchema = z.object({
	limit: z.optional(z.number()).default(10),
	query: z.string(),
});
export type QuickSearchInput = z.infer<typeof QuickSearchSchema>;
