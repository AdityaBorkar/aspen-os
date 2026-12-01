import { z } from "zod";

import { IdSchema } from "#/schemas/utils";

export const UpdatePricelistSettingsSchema = z.object({
	allowBatchSpecific: z.optional(z.boolean()),
	allowPartySpecific: z.optional(z.boolean()),
	defaultBuyingListId: z.optional(z.nullable(IdSchema)),
	defaultSellingListId: z.optional(z.nullable(IdSchema)),
	requireValidity: z.optional(z.boolean()),
});
export type UpdatePricelistSettingsInput = z.infer<typeof UpdatePricelistSettingsSchema>;
