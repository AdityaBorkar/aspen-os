import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { getSetting } from "#/workflow-steps/settings-service";

const GetSettingSchema = z.object({ key: z.string() });
export const getSettingWorkflow = Workflow.name("dms.settings.get")
	.input(GetSettingSchema)
	.handler(async ({ key }, ctx) => getSetting(ctx.db, key));
