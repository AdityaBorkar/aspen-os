import { z } from "zod";

export {
	EmailSchema,
	HexColorSchema,
	IdSchema,
	NameSchema,
	SlugSchema,
} from "@aspen-os/platform/server";
export const LimitSchema = z.optional(z.number().int());
export const OffsetSchema = z.optional(z.number().int());
export const WebsiteSchema = z
	.string()
	.regex(/^https?:\/\/.+/, "Must be a valid URL starting with http:// or https://");
