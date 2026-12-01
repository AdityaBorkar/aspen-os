import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { holidayList } from "#/db-schemas";

const InputSchema = z.object({});
export const listHolidayLists = Workflow.name("hr.config.holiday-list.list")
	.input(InputSchema)
	.handler(async (_input, ctx) => ctx.db.select().from(holidayList));
