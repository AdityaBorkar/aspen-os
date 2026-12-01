import { Workflow } from "@aspen-os/platform/server";
import { count, sql } from "drizzle-orm";

import { dmsFile, dmsFolder } from "#/db-schemas";
import { WithIdSchema } from "#/types";
import { fetchFolderStep } from "#/workflow-steps/fetch-folder";

export const getFolder = Workflow.name("dms.folder.get")
	.input(WithIdSchema)
	.handler(async ({ id }, ctx) => {
		const fetched = await ctx.step.run(fetchFolderStep, { id });

		// Pipelined on a single pooled connection: three tiny aggregates that
		// need no transactional snapshot. Each runs in its own autocommit and
		// settles independently, so failures are rethrown to preserve the
		// previous fail-fast behavior.
		const outcomes = await ctx.db.pipeline([
			ctx.db
				.select({ value: count() })
				.from(dmsFolder)
				.where(sql`${dmsFolder.parent_id} = ${fetched.id} AND ${dmsFolder.is_trashed} = false`),
			ctx.db
				.select({ value: count() })
				.from(dmsFile)
				.where(sql`${dmsFile.folder_id} = ${fetched.id} AND ${dmsFile.status} != 'trashed'`),
			ctx.db
				.select({ value: sql<number>`coalesce(sum(${dmsFile.size}), 0)` })
				.from(dmsFile)
				.where(sql`${dmsFile.path} like ${`${fetched.path}/%`} AND ${dmsFile.status} != 'trashed'`),
		]);
		const values = outcomes.map((outcome) => {
			if (outcome.status === "rejected") {
				throw outcome.reason;
			}
			return outcome.value;
		});
		const childFolders = values[0]?.[0];
		const childFiles = values[1]?.[0];
		const sizes = values[2]?.[0];

		return {
			...fetched,
			childCount: (childFolders?.value ?? 0) + (childFiles?.value ?? 0),
			totalSize: sizes?.value ?? 0,
		};
	});
