import { z } from "zod";

import { TenantStatusSchema } from "#/schemas/enums";
import { LogoStorageKeySchema } from "#/schemas/logo";
import {
	HexColorSchema,
	IdSchema,
	LimitSchema,
	NameSchema,
	OffsetSchema,
	SlugSchema,
} from "#/schemas/utils";

export const OrganizationBrandingSchema = z.object({
	primaryColor: z.optional(HexColorSchema),
});
export type OrganizationBranding = z.infer<typeof OrganizationBrandingSchema>;

export const CreateOrganizationSchema = z.object({
	contractorId: z.optional(z.nullable(z.string())),
	logo: z.optional(z.nullable(LogoStorageKeySchema)),
	name: NameSchema,
	plan: z.optional(z.nullable(z.string())),
	slug: SlugSchema,
	userId: IdSchema,
});
export type CreateOrganizationInput = z.infer<typeof CreateOrganizationSchema>;

export const UpdateOrganizationSchema = z.object({
	branding: z.optional(z.nullable(OrganizationBrandingSchema)),
	contractorId: z.optional(z.nullable(z.string())),
	logo: z.optional(z.nullable(LogoStorageKeySchema)),
	name: z.optional(NameSchema),
	plan: z.optional(z.nullable(z.string())),
	slug: z.optional(SlugSchema),
	status: z.optional(TenantStatusSchema),
	suspendedReason: z.optional(z.nullable(z.string())),
});
export type UpdateOrganizationInput = z.infer<typeof UpdateOrganizationSchema>;

export const OrganizationFiltersSchema = z.object({
	contractorId: z.optional(z.string()),
	limit: LimitSchema,
	offset: OffsetSchema,
	plan: z.optional(z.string()),
	search: z.optional(z.string()),
	status: z.optional(TenantStatusSchema),
});
export type OrganizationFilters = z.infer<typeof OrganizationFiltersSchema>;
