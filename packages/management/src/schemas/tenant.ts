import { z } from "zod";

import { TenantStatusSchema } from "#/schemas/enums";
import { LogoStorageKeySchema } from "#/schemas/logo";
import { LimitSchema, NameSchema, OffsetSchema, SlugSchema } from "#/schemas/utils";

export const ProvisionTenantSchema = z.object({
	logo: z.optional(z.nullable(LogoStorageKeySchema)),
	name: NameSchema,
	plan: z.optional(z.nullable(z.string())),
	serviceProviderId: z.optional(z.nullable(z.string())),
	slug: SlugSchema,
});
export type ProvisionTenantInput = z.infer<typeof ProvisionTenantSchema>;
export const UpdateTenantProfileSchema = z.object({
	logo: z.optional(z.nullable(LogoStorageKeySchema)),
	name: z.optional(NameSchema),
	slug: z.optional(SlugSchema),
});
export type UpdateTenantProfileInput = z.infer<typeof UpdateTenantProfileSchema>;
export const UpdateTenantCompanionSchema = z.object({
	plan: z.optional(z.nullable(z.string())),
});
export type UpdateTenantCompanionInput = z.infer<typeof UpdateTenantCompanionSchema>;
export const TenantFiltersSchema = z.object({
	limit: LimitSchema,
	offset: OffsetSchema,
	plan: z.optional(z.string()),
	search: z.optional(z.string()),
	serviceProviderId: z.optional(z.string()),
	status: z.optional(TenantStatusSchema),
});
export type TenantFilters = z.infer<typeof TenantFiltersSchema>;
