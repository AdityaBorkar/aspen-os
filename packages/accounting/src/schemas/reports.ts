import { z } from "zod";

export const StatementFiltersSchema = z.object({
	accountId: z.optional(z.nullable(z.string())),
	fiscalYear: z.optional(z.nullable(z.string())),
	fromDate: z.optional(z.nullable(z.string())),
	partyId: z.optional(z.nullable(z.string())),
	toDate: z.optional(z.nullable(z.string())),
});
export type StatementFilters = z.infer<typeof StatementFiltersSchema>;
