import { z } from "zod";

import { EntityTypeSchema, PublicLinkPermissionSchema } from "#/schemas/enums";

export const CreatePublicLinkSchema = z.object({
	createdBy: z.string().min(1, "createdBy is required"),
	entityId: z.string().min(1, "entityId is required"),
	entityType: EntityTypeSchema,
	expiresAt: z.optional(z.nullable(z.date())),
	maxViews: z.optional(z.nullable(z.number())),
	password: z.optional(z.nullable(z.string())),
	permission: PublicLinkPermissionSchema,
});
export type CreatePublicLinkInput = z.infer<typeof CreatePublicLinkSchema>;
export const UpdatePublicLinkSchema = z.object({
	expiresAt: z.optional(z.nullable(z.date())),
	isActive: z.optional(z.boolean()),
	maxViews: z.optional(z.nullable(z.number())),
	password: z.optional(z.nullable(z.string())),
	permission: z.optional(PublicLinkPermissionSchema),
});
export type UpdatePublicLinkInput = z.infer<typeof UpdatePublicLinkSchema>;
export const ResolvePublicLinkSchema = z.object({
	password: z.optional(z.string()),
	token: z.string().min(1, "Token is required"),
});
export type ResolvePublicLinkInput = z.infer<typeof ResolvePublicLinkSchema>;
