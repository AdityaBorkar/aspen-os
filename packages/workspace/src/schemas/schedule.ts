import { z } from "zod";

import { ScheduleFormatSchema } from "#/schemas/enums";

export const ScheduleConfigSchema = z.object({
	format: ScheduleFormatSchema,
	recipients: z.array(z.string()),
	subject: z.optional(z.nullable(z.string())),
});
export type ScheduleConfig = z.infer<typeof ScheduleConfigSchema>;
export const CreateScheduleSchema = z.object({
	config: ScheduleConfigSchema,
	cron: z.string(),
	dashboardId: z.string(),
	isActive: z.optional(z.boolean()).default(true),
});
export type CreateScheduleInput = z.infer<typeof CreateScheduleSchema>;
export const UpdateScheduleSchema = z.object({
	config: z.optional(ScheduleConfigSchema),
	cron: z.optional(z.string()),
	isActive: z.optional(z.boolean()),
});
export type UpdateScheduleInput = z.infer<typeof UpdateScheduleSchema>;
export const ScheduleFiltersSchema = z.object({
	dashboardId: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
});
export type ScheduleFilters = z.infer<typeof ScheduleFiltersSchema>;
export const MarkRunScheduleSchema = z.object({
	at: z.optional(z.nullable(z.string())),
	error: z.optional(z.nullable(z.string())),
	id: z.string(),
});
export type MarkRunScheduleInput = z.infer<typeof MarkRunScheduleSchema>;
// New canonical names
export const DeliveryScheduleConfigSchema = ScheduleConfigSchema;
export type DeliveryScheduleConfig = ScheduleConfig;
export const CreateDeliveryScheduleSchema = CreateScheduleSchema;
export type CreateDeliveryScheduleInput = CreateScheduleInput;
export const UpdateDeliveryScheduleSchema = UpdateScheduleSchema;
export type UpdateDeliveryScheduleInput = UpdateScheduleInput;
export const DeliveryScheduleFiltersSchema = ScheduleFiltersSchema;
export type DeliveryScheduleFilters = ScheduleFilters;
export const MarkRunDeliveryScheduleSchema = MarkRunScheduleSchema;
export type MarkRunDeliveryScheduleInput = MarkRunScheduleInput;
