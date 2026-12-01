import { z } from "zod";

import { PartyTypeSchema, PaymentTypeSchema } from "#/schemas/enums";

export const PaymentAllocationInputSchema = z.object({
	allocatedAmount: z.number(),
	referenceId: z.string().min(1, "referenceId is required"),
	referenceType: z.string().min(1, "referenceType is required"),
});
export type PaymentAllocationInput = z.infer<typeof PaymentAllocationInputSchema>;
export const CreatePaymentEntrySchema = z.object({
	allocations: z.optional(z.array(PaymentAllocationInputSchema)).default([]),
	fileId: z.optional(z.nullable(z.string())),
	modeOfPayment: z.optional(z.nullable(z.string())),
	paidAmount: z.number(),
	paidFrom: z.optional(z.nullable(z.string())),
	paidTo: z.optional(z.nullable(z.string())),
	partyId: z.optional(z.nullable(z.string())),
	partyType: z.optional(z.nullable(PartyTypeSchema)),
	paymentType: PaymentTypeSchema,
	postingDate: z.string().min(1, "postingDate is required"),
	referenceDate: z.optional(z.nullable(z.string())),
	referenceNo: z.optional(z.nullable(z.string())),
});
export type CreatePaymentEntryInput = z.infer<typeof CreatePaymentEntrySchema>;
export const PaymentFiltersSchema = z.object({
	partyId: z.optional(z.string()),
	paymentType: z.optional(PaymentTypeSchema),
});
export type PaymentFilters = z.infer<typeof PaymentFiltersSchema>;
export const ReconcileInputSchema = z.object({
	allocations: z.array(PaymentAllocationInputSchema).min(1, "At least one allocation is required"),
	paymentId: z.string().min(1, "paymentId is required"),
});
export type ReconcileInput = z.infer<typeof ReconcileInputSchema>;
export const BankStatementImportSchema = z.object({
	amount: z.number(),
	bankAccount: z.string().min(1, "bankAccount is required"),
	description: z.optional(z.nullable(z.string())),
	referenceNo: z.optional(z.nullable(z.string())),
	statementDate: z.string().min(1, "statementDate is required"),
});
export type BankStatementImport = z.infer<typeof BankStatementImportSchema>;
export const ImportBankStatementSchema = z.object({
	lines: z.array(BankStatementImportSchema).min(1, "At least one line is required"),
});
export type ImportBankStatementInput = z.infer<typeof ImportBankStatementSchema>;
export const MatchBankLineSchema = z.object({
	paymentId: z.string().min(1, "paymentId is required"),
	statementLineId: z.string().min(1, "statementLineId is required"),
});
export type MatchBankLineInput = z.infer<typeof MatchBankLineSchema>;
export const OverdueQuerySchema = z.object({
	asOf: z.optional(z.string()),
	partyId: z.optional(z.string()),
});
export type OverdueQuery = z.infer<typeof OverdueQuerySchema>;
export const AgingQuerySchema = z.object({
	asOf: z.optional(z.string()),
});
export type AgingQuery = z.infer<typeof AgingQuerySchema>;
export const UnallocatedQuerySchema = z.object({
	partyId: z.optional(z.string()),
	partyType: z.optional(PartyTypeSchema),
});
export type UnallocatedQuery = z.infer<typeof UnallocatedQuerySchema>;
