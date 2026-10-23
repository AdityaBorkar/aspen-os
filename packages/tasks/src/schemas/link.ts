import { object } from "valibot";
import type { InferOutput } from "valibot";

import { TaskLinkTypeSchema } from "#/schemas/enums";
import { IdSchema } from "#/schemas/utils";

export const CreateTaskLinkSchema = object({
	linkType: TaskLinkTypeSchema,
	sourceId: IdSchema,
	targetId: IdSchema,
});

export type CreateTaskLinkInput = InferOutput<typeof CreateTaskLinkSchema>;
