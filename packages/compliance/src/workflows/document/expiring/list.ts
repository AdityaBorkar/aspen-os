import { Workflow } from "@aspen-os/platform/server";
import { asc } from "drizzle-orm";

import { complianceDocument } from "#/db-schemas";
import { expiryWindowCondition, requireValidDays } from "#/workflows/document/shared";

const getExpiringDocuments = Workflow.name("document.expiring").handler(
	async (input: { days: number }, ctx) => {
		requireValidDays("days", input.days);

		return ctx.db
			.select()
			.from(complianceDocument)
			.where(expiryWindowCondition(input.days))
			.orderBy(asc(complianceDocument.expiry_date));
	},
);

export { getExpiringDocuments };
