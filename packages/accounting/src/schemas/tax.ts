import { z } from "zod";

import { ChargeTypeSchema } from "#/schemas/enums";

export const TaxRuleInputSchema = z.object({
	accountHead: z.string().min(1, "accountHead is required"),
	chargeType: z.optional(ChargeTypeSchema).default("on_net_total"),
	description: z.optional(z.nullable(z.string())),
	rate: z.number(),
	rowIndex: z.optional(z.number()).default(0),
});
export type TaxRuleInput = z.infer<typeof TaxRuleInputSchema>;
export const CreateTaxTemplateSchema = z.object({
	isSales: z.optional(z.boolean()).default(true),
	name: z.string().min(1, "Name is required"),
	rules: z.array(TaxRuleInputSchema).min(1, "At least one rule is required"),
	taxCategory: z.optional(z.nullable(z.string())),
});
export type CreateTaxTemplateInput = z.infer<typeof CreateTaxTemplateSchema>;
export const UpdateTaxTemplateSchema = z.object({
	isSales: z.optional(z.boolean()),
	name: z.optional(z.string().min(1, "Name is required")),
	rules: z.optional(z.array(TaxRuleInputSchema)),
	taxCategory: z.optional(z.nullable(z.string())),
});
export type UpdateTaxTemplateInput = z.infer<typeof UpdateTaxTemplateSchema>;
export const TaxTemplateFiltersSchema = z.object({
	isSales: z.optional(z.boolean()),
});
export type TaxTemplateFilters = z.infer<typeof TaxTemplateFiltersSchema>;
export const PaymentTermLineSchema = z.object({
	daysAfter: z.number(),
	percent: z.number(),
});
export type PaymentTermLine = z.infer<typeof PaymentTermLineSchema>;
export const CreatePaymentTermTemplateSchema = z.object({
	name: z.string().min(1, "Name is required"),
	schedule: z.array(PaymentTermLineSchema).min(1, "Schedule is required"),
});
export type CreatePaymentTermTemplateInput = z.infer<typeof CreatePaymentTermTemplateSchema>;
export const PaymentTermFiltersSchema = z.object({
	search: z.optional(z.string()),
});
export type PaymentTermFilters = z.infer<typeof PaymentTermFiltersSchema>;
