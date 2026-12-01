import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { shiftSchedule } from "#/db-schemas";

const InputSchema = z.object({});
export const listShiftSchedules = Workflow.name("hr.shift.schedule.list")
	.input(InputSchema)
	.handler(async (_input, ctx) => ctx.db.select().from(shiftSchedule));
