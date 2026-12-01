import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { projectMember } from "#/db-schemas/project-member";
import { IdSchema } from "#/types";

export const listProjectMembers = Workflow.name("project.list-members")
	.input(z.object({ projectId: IdSchema }))
	.handler(async ({ projectId }, ctx) =>
		ctx.step.run("query", async () =>
			ctx.db.select().from(projectMember).where(eq(projectMember.project_id, projectId)),
		),
	);
