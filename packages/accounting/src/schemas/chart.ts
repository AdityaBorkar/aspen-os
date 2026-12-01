import { z } from "zod";

import {
	AccountTypeSchema,
	DocStatusSchema,
	FiscalYearStatusSchema,
	JournalTypeSchema,
	PartyTypeSchema,
	RootTypeSchema,
} from "#/schemas/enums";

export const CreateAccountSchema = z.object({
	accountNumber: z.optional(z.nullable(z.string())),
	accountType: AccountTypeSchema,
	isGroup: z.optional(z.boolean()).default(false),
	name: z.string().min(1, "Name is required"),
	parentId: z.optional(z.nullable(z.string())),
	rootType: RootTypeSchema,
});
export type CreateAccountInput = z.infer<typeof CreateAccountSchema>;
export const UpdateAccountSchema = z.object({
	accountNumber: z.optional(z.nullable(z.string())),
	accountType: z.optional(AccountTypeSchema),
	isDisabled: z.optional(z.boolean()),
	name: z.optional(z.string().min(1, "Name is required")),
	parentId: z.optional(z.nullable(z.string())),
	rootType: z.optional(RootTypeSchema),
});
export type UpdateAccountInput = z.infer<typeof UpdateAccountSchema>;
export const AccountFiltersSchema = z.object({
	accountType: z.optional(AccountTypeSchema),
	includeDisabled: z.optional(z.boolean()),
	parentId: z.optional(z.string()),
	rootType: z.optional(RootTypeSchema),
});
export type AccountFilters = z.infer<typeof AccountFiltersSchema>;
export const CreateFiscalYearSchema = z.object({
	endDate: z.string().min(1, "endDate is required"),
	name: z.string().min(1, "Name is required"),
	startDate: z.string().min(1, "startDate is required"),
});
export type CreateFiscalYearInput = z.infer<typeof CreateFiscalYearSchema>;
export const FiscalYearFiltersSchema = z.object({
	status: z.optional(FiscalYearStatusSchema),
});
export type FiscalYearFilters = z.infer<typeof FiscalYearFiltersSchema>;
export const JournalLineInputSchema = z.object({
	accountId: z.string().min(1, "accountId is required"),
	credit: z.optional(z.number()).default(0),
	debit: z.optional(z.number()).default(0),
	isAdvance: z.optional(z.boolean()).default(false),
	partyId: z.optional(z.nullable(z.string())),
	partyType: z.optional(z.nullable(PartyTypeSchema)),
	referenceId: z.optional(z.nullable(z.string())),
	referenceType: z.optional(z.nullable(z.string())),
});
export type JournalLineInput = z.infer<typeof JournalLineInputSchema>;
export const CreateJournalEntrySchema = z.object({
	entryType: z.optional(JournalTypeSchema).default("journal"),
	isAdvance: z.optional(z.boolean()).default(false),
	lines: z.array(JournalLineInputSchema).min(2, "At least two lines are required"),
	narration: z.optional(z.nullable(z.string())),
	postingDate: z.string().min(1, "postingDate is required"),
	referenceId: z.optional(z.nullable(z.string())),
	referenceType: z.optional(z.nullable(z.string())),
});
export type CreateJournalEntryInput = z.infer<typeof CreateJournalEntrySchema>;
export const JournalFiltersSchema = z.object({
	entryType: z.optional(JournalTypeSchema),
	fromDate: z.optional(z.string()),
	status: z.optional(DocStatusSchema),
	toDate: z.optional(z.string()),
});
export type JournalFilters = z.infer<typeof JournalFiltersSchema>;
export const GlFiltersSchema = z.object({
	accountId: z.optional(z.string()),
	fiscalYear: z.optional(z.string()),
	fromDate: z.optional(z.string()),
	partyId: z.optional(z.string()),
	toDate: z.optional(z.string()),
	voucherId: z.optional(z.string()),
	voucherType: z.optional(z.string()),
});
export type GlFilters = z.infer<typeof GlFiltersSchema>;
