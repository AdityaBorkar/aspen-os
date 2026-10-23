import { Workflow } from "@aspen-os/platform/server";
import { asc, inArray } from "drizzle-orm";

import { complianceDocument } from "#/db-schemas";
import { VERIFICATION_STATUS } from "#/utils/constants";

const getEscalatableDocuments = Workflow.name("document.escalatable").handler(
	async (_input: Record<string, never>, ctx) =>
		ctx.db
			.select()
			.from(complianceDocument)
			.where(
				inArray(complianceDocument.verification_status, [
					VERIFICATION_STATUS.EXPIRED,
					VERIFICATION_STATUS.OVERDUE,
				]),
			)
			.orderBy(asc(complianceDocument.updated_at)),
);

export { getEscalatableDocuments };
