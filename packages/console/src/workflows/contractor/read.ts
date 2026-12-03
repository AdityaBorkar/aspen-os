import { asc, ilike, or } from "drizzle-orm";
import { z } from "zod";

import { contractor } from "#/db-schemas";
import { ContractorFiltersSchema, IdSchema } from "#/types";
import { escapeLikeTerm } from "#/utils/escape-like";
import { Workflow } from "#/utils/workflow";
import { fetchContractor } from "#/workflows/contractor/fetch";

export const listContractors = Workflow.name("contractor.list")
	.input(
		z.object({
			filters: z.optional(ContractorFiltersSchema),
		}),
	)
	.auth({ action: "read", resource: "contractor" })
	.handler(async (input, ctx) =>
		ctx.step.run("query", async () => {
			const parsed = input.filters ?? {};
			const search = parsed.search?.trim();
			const whereClause = search
				? (() => {
						const term = `%${escapeLikeTerm(search)}%`;
						return or(
							ilike(contractor.name, term),
							ilike(contractor.email, term),
							ilike(contractor.company, term),
						);
					})()
				: undefined;
			return ctx.dbUnit.db
				.select({
					company: contractor.company,
					createdAt: contractor.created_at,
					email: contractor.email,
					id: contractor.id,
					name: contractor.name,
					notes: contractor.notes,
					phone: contractor.phone,
					updatedAt: contractor.updated_at,
				})
				.from(contractor)
				.where(whereClause)
				.orderBy(asc(contractor.name))
				.limit(parsed.limit ?? 50)
				.offset(parsed.offset ?? 0);
		}),
	);

export const getContractor = Workflow.name("contractor.get")
	.input(z.object({ id: IdSchema }))
	.auth({ action: "read", resource: "contractor" })
	.handler(async (input, ctx) => ctx.runWorkflow(fetchContractor, input));
