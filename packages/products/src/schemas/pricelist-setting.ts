import { boolean, nullable, object, optional } from "valibot";
import type { InferOutput } from "valibot";

import { IdSchema } from "#/schemas/utils";

export const UpdatePricelistSettingsSchema = object({
	allowBatchSpecific: optional(boolean()),
	allowPartySpecific: optional(boolean()),
	defaultBuyingListId: optional(nullable(IdSchema)),
	defaultSellingListId: optional(nullable(IdSchema)),
	requireValidity: optional(boolean()),
});

export type UpdatePricelistSettingsInput = InferOutput<typeof UpdatePricelistSettingsSchema>;
