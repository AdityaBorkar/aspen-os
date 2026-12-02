import { z } from "zod";

export const TenantUsageFiltersSchema = z.object({
	status: z.optional(z.string()),
});
export type TenantUsageFilters = z.infer<typeof TenantUsageFiltersSchema>;
export const LifecycleReportFiltersSchema = z.object({
	from: z.optional(z.date()),
	status: z.optional(z.string()),
	to: z.optional(z.date()),
});
export type LifecycleReportFilters = z.infer<typeof LifecycleReportFiltersSchema>;
export const AuditReportFiltersSchema = z.object({
	action: z.optional(z.string()),
	actorId: z.optional(z.string()),
	entityType: z.optional(z.string()),
	from: z.optional(z.date()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	to: z.optional(z.date()),
});
export type AuditReportFilters = z.infer<typeof AuditReportFiltersSchema>;
