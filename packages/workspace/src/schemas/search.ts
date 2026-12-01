import { z } from "zod";

export const QuickSearchSchema = z.object({
	limit: z.optional(z.number().int()),
	query: z.string().min(1, "Search query is required"),
});
export type QuickSearchInput = z.infer<typeof QuickSearchSchema>;
