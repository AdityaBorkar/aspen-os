import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { productsSetting } from "#/db-schemas";
import { getOrCreateSingleton } from "#/services/singleton";

export const getSettings = Workflow.name("products.settings.get")
	.input(z.object({}))
	.handler(async (_input, ctx) =>
		ctx.step.run("query", async () =>
			getOrCreateSingleton(ctx.db, productsSetting, "products settings"),
		),
	);
