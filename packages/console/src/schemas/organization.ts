import { z } from "zod";

import { LogoStorageKeySchema } from "#/schemas/logo";
import { HexColorSchema, LimitSchema, NameSchema, OffsetSchema, SlugSchema } from "#/schemas/utils";

export const OrganizationBrandingSchema = z.object({
	logo: z.optional(z.nullable(LogoStorageKeySchema)),
	primaryColor: z.optional(HexColorSchema),
});
export type OrganizationBranding = z.infer<typeof OrganizationBrandingSchema>;
export const UpdateOrganizationSchema = z.object({
	branding: z.optional(z.nullable(OrganizationBrandingSchema)),
	name: z.optional(NameSchema),
	slug: z.optional(SlugSchema),
});
export type UpdateOrganizationInput = z.infer<typeof UpdateOrganizationSchema>;
export const OrganizationFiltersSchema = z.object({
	limit: LimitSchema,
	offset: OffsetSchema,
	search: z.optional(z.string()),
});
export type OrganizationFilters = z.infer<typeof OrganizationFiltersSchema>;
