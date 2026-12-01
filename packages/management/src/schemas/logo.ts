import { z } from "zod";

import { IdSchema } from "#/schemas/utils";

export const LOGO_OWNER_TYPE = {
	ORGANIZATION: "organization",
	SERVICE_PROVIDER: "service-provider",
	TENANT: "tenant",
} as const;
export type LogoOwnerType = (typeof LOGO_OWNER_TYPE)[keyof typeof LOGO_OWNER_TYPE];
export const LogoOwnerTypeSchema = z.enum(Object.values(LOGO_OWNER_TYPE));
export const LOGO_ALLOWED_CONTENT_TYPES = [
	"image/avif",
	"image/gif",
	"image/jpeg",
	"image/png",
	"image/svg+xml",
	"image/webp",
] as const;
export type LogoContentType = (typeof LOGO_ALLOWED_CONTENT_TYPES)[number];
export const LogoContentTypeSchema = z.enum([...LOGO_ALLOWED_CONTENT_TYPES]);
export const MAX_LOGO_SIZE = 2 * 1024 * 1024;
export const LOGO_KEY_PREFIX = "logos/";
/**
 * Storage reference for a logo.
 *
 * Logos are binary objects owned by the platform Storage unit. The database
 * never stores bytes, data URLs, or external URLs — it stores the Storage
 * logical key (for example `logos/tenant/<id>/logo.png`). Use the logo
 * upload workflows to write bytes through Storage, then persist the returned
 * key. Resolve a display URL with the logo download-url workflows.
 */
export const LogoStorageKeySchema = z
	.string()
	.min(1, "Logo storage key is required")
	.max(1024, "Logo storage key must be at most 1024 characters")
	.regex(
		/^logos\//,
		"Logo must be a Storage key starting with logos/ — upload via the logo upload workflow",
	);
export type LogoStorageKey = z.infer<typeof LogoStorageKeySchema>;
export const LogoFileNameSchema = z
	.string()
	.min(1, "File name is required")
	.max(255, "File name must be at most 255 characters")
	.regex(/^[^/\\]+$/, "File name must not contain path separators");
export const UploadLogoSchema = z.object({
	body: z.unknown(),
	contentType: LogoContentTypeSchema,
	fileName: LogoFileNameSchema,
	id: IdSchema,
});
export type UploadLogoInput = z.infer<typeof UploadLogoSchema>;
export const RemoveLogoSchema = z.object({
	id: IdSchema,
});
export type RemoveLogoInput = z.infer<typeof RemoveLogoSchema>;
export const LogoUrlSchema = z.object({
	expiresIn: z.optional(z.number().int()),
	id: IdSchema,
});
export type LogoUrlInput = z.infer<typeof LogoUrlSchema>;
export const IssueLogoUploadUrlSchema = z.object({
	contentType: LogoContentTypeSchema,
	expiresIn: z.optional(z.number().int()),
	fileName: LogoFileNameSchema,
	id: IdSchema,
});
export type IssueLogoUploadUrlInput = z.infer<typeof IssueLogoUploadUrlSchema>;
export const AttachLogoSchema = z.object({
	id: IdSchema,
	storageKey: LogoStorageKeySchema,
});
export type AttachLogoInput = z.infer<typeof AttachLogoSchema>;
export const NullableLogoStorageKeySchema = z.nullable(LogoStorageKeySchema);
export const OptionalNullableLogoSchema = z.optional(NullableLogoStorageKeySchema);
