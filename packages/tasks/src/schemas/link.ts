import { z } from "zod";

import { TaskLinkTypeSchema } from "#/schemas/enums";
import { IdSchema } from "#/schemas/utils";

export const CreateTaskLinkSchema = z.object({
	linkType: TaskLinkTypeSchema,
	sourceId: IdSchema,
	targetId: IdSchema,
});
export type CreateTaskLinkInput = z.infer<typeof CreateTaskLinkSchema>;
