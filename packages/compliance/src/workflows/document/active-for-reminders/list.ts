import { Workflow } from "@aspen-os/platform/server";
import { desc } from "drizzle-orm";

import { complianceDocument } from "#/db-schemas";
import { activeWithDateCondition } from "#/workflows/document/shared";

const getActiveDocumentsForReminders = Workflow.name("document.active-for-reminders").handler(
	async (_input: Record<string, never>, ctx) =>
		ctx.db
			.select()
			.from(complianceDocument)
			.where(activeWithDateCondition())
			.orderBy(desc(complianceDocument.updated_at)),
);

export { getActiveDocumentsForReminders };
