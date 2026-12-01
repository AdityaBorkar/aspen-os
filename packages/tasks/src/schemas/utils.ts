import { z } from "zod";

export { HexColorSchema, IdSchema, NameSchema } from "@aspen-os/platform/server";
const PROJECT_KEY_REGEX = /^[A-Z]{2,10}$/;
export const TitleSchema = z
	.string()
	.min(1, "Title is required")
	.max(500, "Must be at most 500 characters");
/** A whole number (e.g. sort orders, durations in whole units). */
export const IntSchema = z.number().int();
export const ProjectKeySchema = z
	.string()
	.min(2, "Must be at least 2 characters")
	.max(10, "Must be at most 10 characters")
	.regex(PROJECT_KEY_REGEX, "Must be uppercase letters only (2-10 chars)");
