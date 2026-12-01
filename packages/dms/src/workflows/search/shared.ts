import { z } from "zod";

import { SearchOptionsSchema } from "#/types";

export const SearchInputSchema = z.object({
	options: SearchOptionsSchema,
	query: z.string(),
});
