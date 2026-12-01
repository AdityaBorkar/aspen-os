import { z } from "zod";

import {
	AssetStatusSchema,
	DepreciationFrequencySchema,
	DepreciationMethodSchema,
} from "#/schemas/enums";

export const CreateAssetCategorySchema = z.object({
	accumulatedAccount: z.optional(z.nullable(z.string())),
	depreciationAccount: z.optional(z.nullable(z.string())),
	depreciationMethod: DepreciationMethodSchema,
	frequency: z.optional(DepreciationFrequencySchema).default("yearly"),
	name: z.string().min(1, "Name is required"),
	residualValue: z.optional(z.number()).default(0),
	usefulLifeYears: z.optional(z.number()).default(5),
});
export type CreateAssetCategoryInput = z.infer<typeof CreateAssetCategorySchema>;
export const CreateAssetLocationSchema = z.object({
	address: z.optional(z.nullable(z.string())),
	name: z.string().min(1, "Name is required"),
});
export type CreateAssetLocationInput = z.infer<typeof CreateAssetLocationSchema>;
export const FinanceBookInputSchema = z.object({
	depreciationMethod: DepreciationMethodSchema,
	frequency: z.optional(DepreciationFrequencySchema).default("yearly"),
	residualValue: z.optional(z.number()).default(0),
	usefulLifeYears: z.optional(z.number()).default(5),
});
export type FinanceBookInput = z.infer<typeof FinanceBookInputSchema>;
export const CreateAssetSchema = z.object({
	assetName: z.string().min(1, "assetName is required"),
	availableForUseDate: z.optional(z.nullable(z.string())),
	categoryId: z.string().min(1, "categoryId is required"),
	custodian: z.optional(z.nullable(z.string())),
	financeBook: z.optional(FinanceBookInputSchema),
	grossValue: z.number(),
	insurance: z.optional(z.nullable(z.string())),
	itemId: z.optional(z.nullable(z.string())),
	locationId: z.optional(z.nullable(z.string())),
	openingAccumulatedDepreciation: z.optional(z.number()).default(0),
	purchaseDate: z.optional(z.nullable(z.string())),
	quantity: z.optional(z.number()).default(1),
	supplierInvoiceId: z.optional(z.nullable(z.string())),
});
export type CreateAssetInput = z.infer<typeof CreateAssetSchema>;
export const TransferAssetSchema = z.object({
	note: z.optional(z.nullable(z.string())),
	toLocationId: z.string().min(1, "toLocationId is required"),
});
export type TransferAssetInput = z.infer<typeof TransferAssetSchema>;
export const RepairAssetSchema = z.object({
	cost: z.optional(z.number()).default(0),
	note: z.optional(z.nullable(z.string())),
});
export type RepairAssetInput = z.infer<typeof RepairAssetSchema>;
export const DisposeAssetSchema = z.object({
	disposalAccount: z.optional(z.nullable(z.string())),
	disposalDate: z.string().min(1, "disposalDate is required"),
	proceeds: z.optional(z.number()).default(0),
});
export type DisposeAssetInput = z.infer<typeof DisposeAssetSchema>;
export const AssetFiltersSchema = z.object({
	categoryId: z.optional(z.string()),
	status: z.optional(AssetStatusSchema),
});
export type AssetFilters = z.infer<typeof AssetFiltersSchema>;
