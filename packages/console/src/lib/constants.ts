import { organizationStatusEnum } from "#/definitions/db/organization";

// View over organizationStatusEnum: keys are the uppercased pgEnum values, so the
// database enum stays the single source of truth.
export const ORGANIZATION_STATUS = Object.fromEntries(
	organizationStatusEnum.enumValues.map((value) => [value.toUpperCase(), value] as const),
) as { [V in (typeof organizationStatusEnum.enumValues)[number] as Uppercase<V>]: V };

export type OrganizationStatus = (typeof ORGANIZATION_STATUS)[keyof typeof ORGANIZATION_STATUS];
