import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { timeEntry } from "#/db-schemas/time-entry";
import { IdSchema } from "#/types";

export const deleteTimeEntry = Workflow.name("time-entry.delete")
	.input(z.object({ id: IdSchema }))
	.handler(async ({ id }, ctx) => {
		await ctx.db.delete(timeEntry).where(eq(timeEntry.id, id));
	});
