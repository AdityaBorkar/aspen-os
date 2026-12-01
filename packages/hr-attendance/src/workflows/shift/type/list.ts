import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { shiftType } from "#/db-schemas";

const InputSchema = z.object({});
export const listShiftTypes = Workflow.name("hr.shift.type.list")
	.input(InputSchema)
	.handler(async (_input, ctx) => ctx.db.select().from(shiftType));
