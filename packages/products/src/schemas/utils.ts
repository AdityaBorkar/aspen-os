import { z } from "zod";

export { EmailSchema, HexColorSchema, NameSchema } from "@aspen-os/platform/server";
export { IdSchema, WithIdSchema } from "@aspen-os/platform/server";
/**
 * 3-state update protocol for nullable fields: absent (undefined) means ignore,
 * null means clear, and a value means set. Use in Update* schemas instead of the
 * redundant z.nullish(z.nullable(...)).
 */
export function clearable<const TWrapped extends z.ZodType>(wrapped: TWrapped) {
	return z.nullish(wrapped);
}
export const ListPaginationSchema = z.object({
	limit: z.optional(z.number().int().min(0).max(500)),
	offset: z.optional(z.number().int().min(0)),
});
export type ListPaginationInput = z.infer<typeof ListPaginationSchema>;
