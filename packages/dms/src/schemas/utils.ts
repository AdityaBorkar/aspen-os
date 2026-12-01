import { z } from "zod";

export {
	EmailSchema,
	HexColorSchema,
	IdSchema,
	NameSchema,
	WithIdSchema,
} from "@aspen-os/platform/server";
const NAME_NO_SLASH_REGEX = /^[^/]+$/;
export const FileNameSchema = z
	.string()
	.min(1, "File name is required")
	.max(255, "Must be at most 255 characters")
	.regex(NAME_NO_SLASH_REGEX, "Must not contain slashes")
	.refine((val) => !val.includes("\0"), "Must not contain null bytes");
export const LabelNameSchema = z
	.string()
	.min(1, "Label name is required")
	.max(100, "Must be at most 100 characters");
export const FileIdSchema = z.string();
export const WithFileIdSchema = z.object({ id: FileIdSchema });
/**
 * Non-empty string factory shared by DMS schemas. Requires at least one
 * character with a caller-provided message.
 */
export function nonEmptyString(message = "Field is required") {
	return z.string().min(1, message);
}
