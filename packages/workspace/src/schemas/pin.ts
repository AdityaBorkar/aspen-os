import { z } from "zod";

import { IdSchema } from "#/schemas/utils";

export const PinItemInputSchema = z.object({
	itemId: IdSchema,
	itemType: z.string(),
	userId: z.optional(IdSchema),
});
export type PinItemInput = z.infer<typeof PinItemInputSchema>;
export const ListPinsSchema = z.object({
	itemType: z.optional(z.string()),
});
export type ListPinsInput = z.infer<typeof ListPinsSchema>;
export const UnpinItemSchema = z.object({
	id: IdSchema,
});
export type UnpinItemInput = z.infer<typeof UnpinItemSchema>;
