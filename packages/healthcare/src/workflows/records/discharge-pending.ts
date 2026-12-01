import { Workflow } from "@aspen-os/platform/server";
import { desc, eq } from "drizzle-orm";
import { z } from "zod";

import { healthcareClinicalDocument, healthcareDischargeSummary } from "#/db-schemas/records";
import { TimelineQuerySchema } from "#/schemas/records";

const DischargePendingInputSchema = z.object({
	input: z.object({
		...TimelineQuerySchema.shape,
		patientId: z.optional(z.string()),
		ward: z.optional(z.string()),
	}),
});
export const dischargePending = Workflow.name("healthcare.records.discharge-pending")
	.input(DischargePendingInputSchema)
	.handler(async ({ input }, ctx) => {
		const parsed = z.parse(DischargePendingInputSchema, { input }).input;
		const branchId = parsed.branchId ?? "main";
		const [summaries, docs] = await ctx.step.run("load-pending", async () =>
			ctx.db.batch([
				ctx.db
					.select()
					.from(healthcareDischargeSummary)
					.where(eq(healthcareDischargeSummary.branch_id, branchId))
					.orderBy(desc(healthcareDischargeSummary.created_at))
					.limit(500),
				ctx.db
					.select()
					.from(healthcareClinicalDocument)
					.where(eq(healthcareClinicalDocument.branch_id, branchId))
					.orderBy(desc(healthcareClinicalDocument.created_at))
					.limit(500),
			]),
		);
		const issued = new Set(summaries.map((row) => row.encounter_id));
		const pending = docs
			.filter((row) => {
				if (parsed.patientId && row.patient_id !== parsed.patientId) {
					return false;
				}
				if (parsed.ward) {
					const ward = z.safeParse(z.string(), row.payload.ward).data ?? null;
					if (ward !== parsed.ward) {
						return false;
					}
				}
				return !issued.has(row.encounter_id ?? "");
			})
			.map((row) => ({
				encounterId: row.encounter_id,
				id: row.id,
				label: row.label,
				patientId: row.patient_id,
				uploadedAt: row.uploaded_at.toISOString(),
				ward: z.safeParse(z.string(), row.payload.ward).data ?? null,
			}));
		return {
			issued: summaries.length,
			patientId: parsed.patientId ?? null,
			pending,
			ward: parsed.ward ?? null,
		};
	});
