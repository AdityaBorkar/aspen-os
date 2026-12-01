import { z } from "zod";

import { WorkspaceItemTypeSchema } from "#/schemas/enums";
import { IdSchema } from "#/schemas/utils";

export const TouchRecentSchema = z.object({
	itemId: IdSchema,
	itemType: WorkspaceItemTypeSchema,
});
export type TouchRecentInput = z.infer<typeof TouchRecentSchema>;
export const ListRecentSchema = z.object({
	itemType: z.optional(WorkspaceItemTypeSchema),
	limit: z.optional(z.number().int()),
});
export type ListRecentInput = z.infer<typeof ListRecentSchema>;
