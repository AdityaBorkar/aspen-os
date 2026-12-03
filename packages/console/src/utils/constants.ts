export const TENANT_STATUS = {
	ACTIVE: "active",
	CHURNED: "churned",
	ONBOARDING: "onboarding",
	SUSPENDED: "suspended",
} as const;

export type TenantStatus = (typeof TENANT_STATUS)[keyof typeof TENANT_STATUS];
