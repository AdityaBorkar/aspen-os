import { z } from "zod";

export {
	EmailSchema,
	HexColorSchema,
	IdSchema,
	NameSchema,
	WithIdSchema,
} from "@aspen-os/platform/server";
export const BranchIdSchema = z.optional(z.string()).default("main");
const PHONE_REGEX = /^[+0-9][0-9\s-]*$/;
export const PhoneSchema = z
	.string()
	.min(7, "Must be at least 7 characters")
	.max(20, "Must be at most 20 characters")
	.regex(PHONE_REGEX, "Must be a valid phone number");
const DATE_STRING_REGEX = /^\d{4}-\d{2}-\d{2}$/;
export const DateStringSchema = z
	.string()
	.regex(DATE_STRING_REGEX, "Must be a date string (YYYY-MM-DD)");
export const PaginationSchema = z.object({
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
});
export type PaginationInput = z.infer<typeof PaginationSchema>;
