import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { productsPricelistSetting } from "#/db-schemas";
import { getOrCreateSingleton } from "#/services/singleton";

export const getPricelistSettingsWorkflow = Workflow.name("products.pricelist-setting.get")
	.input(z.object({}))
	.handler(async (_input, ctx) =>
		ctx.step.run("query", async () =>
			getOrCreateSingleton(ctx.db, productsPricelistSetting, "pricelist settings"),
		),
	);
