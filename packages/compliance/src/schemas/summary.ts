import { z } from "zod";

export const SummarySchema = z.object({
	activeObligations: z.number(),
	byBranch: z.record(z.string(), z.number()),
	byCategory: z.record(z.string(), z.number()),
	bySourceModule: z.record(z.string(), z.number()),
	byStatus: z.record(z.string(), z.number()),
	documentsGenerated30d: z.number(),
	dueSoon: z.number(),
	expired: z.number(),
	expiringSoon: z.number(),
	healthScore: z.number(),
	overdue: z.number(),
	pendingReview: z.number(),
	rejected: z.number(),
	total: z.number(),
	verified: z.number(),
});
export type SummaryOutput = z.infer<typeof SummarySchema>;
