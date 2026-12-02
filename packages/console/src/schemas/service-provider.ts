import { z } from "zod";

import { SpStatusSchema } from "#/schemas/enums";
import { LogoStorageKeySchema } from "#/schemas/logo";
import {
	EmailSchema,
	LimitSchema,
	NameSchema,
	OffsetSchema,
	SlugSchema,
	WebsiteSchema,
} from "#/schemas/utils";

export const CreateServiceProviderSchema = z.object({
	address: z.optional(z.nullable(z.string())),
	description: z.optional(z.nullable(z.string())),
	email: EmailSchema,
	logo: z.optional(z.nullable(LogoStorageKeySchema)),
	name: NameSchema,
	phone: z.optional(z.nullable(z.string())),
	slug: SlugSchema,
	website: WebsiteSchema,
});
export type CreateServiceProviderInput = z.infer<typeof CreateServiceProviderSchema>;
export const UpdateServiceProviderSchema = z.object({
	address: z.optional(z.string()),
	description: z.optional(z.string()),
	email: z.optional(EmailSchema),
	logo: z.optional(z.nullable(LogoStorageKeySchema)),
	name: z.optional(NameSchema),
	phone: z.optional(z.string()),
	slug: z.optional(SlugSchema),
	website: z.optional(WebsiteSchema),
});
export type UpdateServiceProviderInput = z.infer<typeof UpdateServiceProviderSchema>;
export const ServiceProviderFiltersSchema = z.object({
	limit: LimitSchema,
	offset: OffsetSchema,
	search: z.optional(z.string()),
	status: z.optional(SpStatusSchema),
});
export type ServiceProviderFilters = z.infer<typeof ServiceProviderFiltersSchema>;
