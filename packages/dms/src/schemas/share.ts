import { z } from "zod";

import { EntityTypeSchema, GranteeTypeSchema, SharePermissionSchema } from "#/schemas/enums";
import { nonEmptyString } from "#/schemas/utils";

export const CreateShareSchema = z.object({
	entityId: nonEmptyString("entityId is required"),
	entityType: EntityTypeSchema,
	expiresAt: z.optional(z.nullable(z.date())),
	granteeId: nonEmptyString("granteeId is required"),
	granteeType: GranteeTypeSchema,
	message: z.optional(z.nullable(z.string())),
	permission: z.optional(SharePermissionSchema).default("viewer"),
	sharedBy: nonEmptyString("sharedBy is required"),
});
export type CreateShareInput = z.infer<typeof CreateShareSchema>;
export const UpdateShareSchema = z.object({
	expiresAt: z.optional(z.nullable(z.date())),
	permission: z.optional(SharePermissionSchema),
});
export type UpdateShareInput = z.infer<typeof UpdateShareSchema>;
export const ResolveShareTokenSchema = z.object({
	token: z.string().refine((val) => val.length > 0, "Token is required"),
});
export type ResolveShareTokenInput = z.infer<typeof ResolveShareTokenSchema>;
export const ListSharedWithMeOptionsSchema = z.object({
	limit: z.optional(z.number()).default(50),
	offset: z.optional(z.number()).default(0),
});
export type ListSharedWithMeOptions = z.infer<typeof ListSharedWithMeOptionsSchema>;
/**
 * Parse a share expiry value (Date or string) into a Date, returning null for
 * nullish input. Throws on invalid dates.
 */
export function parseShareExpiry(value: Date | null | undefined): Date | null {
	if (value === null || value === undefined) {
		return null;
	}
	const parsed = value instanceof Date ? value : new Date(value);
	if (Number.isNaN(parsed.getTime())) {
		throw new Error(`Invalid expiresAt value: "${String(value)}".`);
	}
	return parsed;
}
