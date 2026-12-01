import { z } from "zod";

export { IdSchema, NameSchema, WithIdSchema } from "@aspen-os/platform/server";
export const DOMAIN_REGEX = /^[a-z][a-z0-9_-]*:[a-z][a-z0-9_-]*$/;
const IANA_TZ_REGEX = /^[A-Za-z_]+(?:\/[A-Za-z_+-]+)*$/;
export const TitleSchema = z
	.string()
	.min(1, "Title is required")
	.max(255, "Must be at most 255 characters");
export const DomainSchema = z
	.string()
	.min(1, "Domain is required")
	.max(255, "Must be at most 255 characters")
	.regex(
		DOMAIN_REGEX,
		"Domain must follow the <module>:<entity> convention (e.g. workspace:draft)",
	);
export const TimezoneSchema = z
	.string()
	.min(1, "Timezone is required")
	.regex(IANA_TZ_REGEX, "Must be a valid IANA timezone (e.g. UTC, Asia/Kolkata)");
export const LimitSchema = z.optional(z.number().int().min(0)).default(50);
export const OffsetSchema = z.optional(z.number().int().min(0)).default(0);
