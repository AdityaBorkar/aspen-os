import { UOM_CATEGORY } from "@aspen-os/foundation";
import { z } from "zod";

import { BranchIdSchema, NameSchema } from "#/schemas/utils";

const ServiceId = z.string().min(1, "Service ID is required");
const BillingUomCategorySchema = z.enum(
	[UOM_CATEGORY.COUNT, UOM_CATEGORY.SESSION],
	"Billing unit must be a Count or Session unit (see UOM master)",
);
const DurationUomCategorySchema = z.enum(
	[UOM_CATEGORY.TIME],
	"Duration unit must be a Time unit (see UOM master)",
);
const ServiceUomFields = {
	billingUomCategory: z.optional(BillingUomCategorySchema),
	billingUomId: z.optional(z.string().min(1)),
	durationUomCategory: z.optional(DurationUomCategorySchema),
	durationUomId: z.optional(z.string().min(1)),
	durationValue: z.optional(z.number().gt(0, "Duration must be greater than 0")),
};
export const CreateServiceSchema = z.object({
	basePrice: z.optional(z.number()),
	branchId: BranchIdSchema,
	code: z.string().min(1, "Service code is required"),
	department: z.optional(z.string().min(1).max(120)),
	modality: z.optional(z.string().min(1).max(60)),
	name: NameSchema,
	pathy: z.optional(z.string().min(1).max(60)),
	teleExempt: z.optional(z.boolean()).default(false),
	...ServiceUomFields,
});
export type CreateServiceInput = z.infer<typeof CreateServiceSchema>;
export const UpdateServiceSchema = z.object({
	id: ServiceId,
	patch: z.object({
		basePrice: z.optional(z.number()),
		department: z.optional(z.nullable(z.string().max(120))),
		modality: z.optional(z.nullable(z.string().max(60))),
		name: z.optional(NameSchema),
		pathy: z.optional(z.nullable(z.string().max(60))),
		teleExempt: z.optional(z.boolean()),
		...ServiceUomFields,
	}),
});
export type UpdateServiceInput = z.infer<typeof UpdateServiceSchema>;
export const ServiceFiltersSchema = z.object({
	branchId: BranchIdSchema,
	department: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	modality: z.optional(z.string()),
	offset: z.optional(z.number().int()),
	pathy: z.optional(z.string()),
	search: z.optional(z.string()),
	status: z.optional(z.string()),
});
export type ServiceFiltersInput = z.infer<typeof ServiceFiltersSchema>;
export const ServiceIdSchema = z.object({ id: ServiceId });
export type ServiceIdInput = z.infer<typeof ServiceIdSchema>;
export const MapFacilitiesSchema = z.object({
	branchId: BranchIdSchema,
	facilityId: z.string().min(1, "Facility ID is required"),
	serviceId: ServiceId,
});
export type MapFacilitiesInput = z.infer<typeof MapFacilitiesSchema>;
export const SetPriceSchema = z.object({
	amount: z.number(),
	branchId: BranchIdSchema,
	effectiveFrom: z.optional(z.string()),
	gstPct: z.optional(z.number().min(0)),
	pricelist: z.optional(z.string()).default("standard"),
	pricelistId: z.optional(z.string().min(1)),
	serviceId: ServiceId,
});
export type SetPriceInput = z.infer<typeof SetPriceSchema>;
export const CreateDiscountRuleSchema = z.object({
	branchId: BranchIdSchema,
	code: z.optional(z.string()),
	minQty: z.optional(z.number().int()),
	pct: z.number(),
	serviceId: z.optional(z.string()),
});
export type CreateDiscountRuleInput = z.infer<typeof CreateDiscountRuleSchema>;
export const DefinePackageSchema = z.object({
	branchId: BranchIdSchema,
	name: NameSchema,
	price: z.number(),
	serviceIds: z.array(z.string().min(1)),
});
export type DefinePackageInput = z.infer<typeof DefinePackageSchema>;
export const RedeemPackageSchema = z.object({
	branchId: BranchIdSchema,
	packageId: z.string().min(1, "Package ID is required"),
	patientId: z.string().min(1, "Patient ID is required"),
});
export type RedeemPackageInput = z.infer<typeof RedeemPackageSchema>;
export const CreatePricelistSchema = z.object({
	branchId: BranchIdSchema,
	code: z
		.string()
		.min(1, "Pricelist code is required")
		.max(40, "Pricelist code must be at most 40 characters"),
	currency: z.optional(z.string().min(3).max(3)).default("INR"),
	name: NameSchema,
	payer: z.optional(z.string().min(1).max(60)),
	scope: z.optional(z.enum(["global", "branch"])).default("branch"),
	taxInclusive: z.optional(z.boolean()).default(true),
});
export type CreatePricelistInput = z.infer<typeof CreatePricelistSchema>;
export const UpdatePricelistSchema = z.object({
	id: ServiceId,
	patch: z.object({
		currency: z.optional(z.string().min(3).max(3)),
		name: z.optional(NameSchema),
		payer: z.optional(z.nullable(z.string().max(60))),
		scope: z.optional(z.enum(["global", "branch"])),
		taxInclusive: z.optional(z.boolean()),
	}),
});
export type UpdatePricelistInput = z.infer<typeof UpdatePricelistSchema>;
export const PricelistFiltersSchema = z.object({
	branchId: BranchIdSchema,
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	payer: z.optional(z.string()),
	search: z.optional(z.string()),
	status: z.optional(z.string()),
});
export type PricelistFiltersInput = z.infer<typeof PricelistFiltersSchema>;
export const PricelistIdSchema = z.object({ id: ServiceId });
export type PricelistIdInput = z.infer<typeof PricelistIdSchema>;
export const EnsureDefaultPricelistSchema = z.object({
	branchId: BranchIdSchema,
	currency: z.optional(z.string().min(3).max(3)).default("INR"),
	taxInclusive: z.optional(z.boolean()).default(true),
});
export type EnsureDefaultPricelistInput = z.infer<typeof EnsureDefaultPricelistSchema>;
export const PublishPricelistSchema = z.object({
	effectiveFrom: z.optional(z.string()),
	effectiveTo: z.optional(z.nullable(z.string())),
	id: ServiceId,
});
export type PublishPricelistInput = z.infer<typeof PublishPricelistSchema>;
export const ResolvePriceSchema = z.object({
	branchId: BranchIdSchema,
	date: z.optional(z.string()),
	payer: z.optional(z.string()),
	pricelistId: z.optional(z.string().min(1)),
	serviceId: ServiceId,
});
export type ResolvePriceInput = z.infer<typeof ResolvePriceSchema>;
export const PreviewBulkRevisionSchema = z.object({
	branchId: BranchIdSchema,
	pricelistId: ServiceId,
	rows: z.optional(
		z.array(
			z.object({
				amount: z.number().min(0),
				serviceId: ServiceId,
			}),
		),
	),
	upliftPct: z.optional(z.number()),
});
export type PreviewBulkRevisionInput = z.infer<typeof PreviewBulkRevisionSchema>;
export const ApplyBulkRevisionSchema = z.object({
	approvedBy: z.string().min(1, "Approver is required"),
	branchId: BranchIdSchema,
	effectiveFrom: z.string().min(1, "Effective date is required"),
	pricelistId: ServiceId,
	requestedBy: z.string().min(1, "Requester is required"),
	rows: z.optional(
		z.array(
			z.object({
				amount: z.number().min(0),
				serviceId: ServiceId,
			}),
		),
	),
	upliftPct: z.optional(z.number()),
});
export type ApplyBulkRevisionInput = z.infer<typeof ApplyBulkRevisionSchema>;
