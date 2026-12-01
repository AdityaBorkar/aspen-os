import { Workflow } from "@aspen-os/platform/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { leaveLedgerEntry } from "#/db-schemas";

const InputSchema = z.object({
	employeeId: z.string().min(1, "employeeId is required"),
	leaveType: z.optional(z.string().min(1, "leaveType is required")),
});
export const listLedgerEntries = Workflow.name("hr.leave.ledger-entry.list")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { employeeId, leaveType } = input;
		const conditions = [eq(leaveLedgerEntry.employee_id, employeeId)];
		if (leaveType) {
			conditions.push(eq(leaveLedgerEntry.leave_type, leaveType));
		}
		return ctx.db
			.select()
			.from(leaveLedgerEntry)
			.where(and(...conditions));
	});
