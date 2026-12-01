import type { JsonValue } from "@aspen-os/platform/server";
import { z } from "zod";

import { OrganizationBrandingSchema } from "#/schemas/organization";

const NullableBrandingSchema = z.nullable(OrganizationBrandingSchema);
export function readBrandingLogo(branding: JsonValue | null): string | null {
	const parsed = z.safeParse(NullableBrandingSchema, branding);
	if (!parsed.success) {
		return null;
	}
	return parsed.data?.logo ?? null;
}
export function brandingWithLogo(branding: JsonValue | null, logo: string | null): JsonValue {
	const parsed = z.safeParse(NullableBrandingSchema, branding);
	const existing = parsed.success && parsed.data ? parsed.data : {};
	return { ...existing, logo };
}
