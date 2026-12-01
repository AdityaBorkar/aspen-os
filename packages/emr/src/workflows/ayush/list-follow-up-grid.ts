import type { JsonValue } from "@aspen-os/platform/server";
import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { healthcareAyushCaseSheet } from "#/db-schemas/ayush";
import { FollowUpGridListSchema } from "#/schemas/ayush";

const ListGridInputSchema = z.object({ input: FollowUpGridListSchema });
interface FollowUpGridEntry {
	[key: string]: string | number | undefined;
	at?: string;
	improvement?: string;
	notes?: string;
	visitNo?: number;
}
const FollowUpGridEntrySchema = z.object({
	at: z.optional(z.string()),
	improvement: z.optional(z.string()),
	notes: z.optional(z.string()),
	visitNo: z.optional(z.number()),
});
function isFollowUpGridEntry(value: JsonValue): value is FollowUpGridEntry {
	if (value instanceof Date || Array.isArray(value)) {
		return false;
	}
	return z.safeParse(FollowUpGridEntrySchema, value).success;
}
export const listFollowUpGrid = Workflow.name("emr.ayush.list-follow-up-grid")
	.input(ListGridInputSchema)
	.handler(async ({ input }, ctx) => {
		const parsed = z.parse(FollowUpGridListSchema, input);
		const row = await ctx.step.run("fetch-case-sheet", async () => {
			const [kase] = await ctx.db
				.select()
				.from(healthcareAyushCaseSheet)
				.where(eq(healthcareAyushCaseSheet.id, parsed.caseId))
				.limit(1);
			if (!kase) {
				throw new Error("Case sheet not found; save the case sheet first");
			}
			return kase;
		});
		const grid = row.payload.followupGrid;
		const gridRows: JsonValue[] = Array.isArray(grid) ? grid : [];
		return gridRows.map((entry, index) => {
			const gridEntry: FollowUpGridEntry = isFollowUpGridEntry(entry) ? entry : {};
			return {
				at: z.safeParse(z.string(), gridEntry.at).data ?? null,
				improvement: z.safeParse(z.string(), gridEntry.improvement).data ?? "same",
				index,
				notes: z.safeParse(z.string(), gridEntry.notes).data ?? "",
				visitNo: z.safeParse(z.number(), gridEntry.visitNo).data ?? index + 1,
			};
		});
	});
