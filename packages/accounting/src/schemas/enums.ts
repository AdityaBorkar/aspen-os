import { z } from "zod";

import {
	ACCOUNT_TYPE,
	ASSET_STATUS,
	BANK_MATCH_STATUS,
	CHARGE_TYPE,
	DEPRECIATION_FREQUENCY,
	DEPRECIATION_METHOD,
	DOC_STATUS,
	FISCAL_YEAR_STATUS,
	INVOICE_STATUS,
	JOURNAL_TYPE,
	MATERIAL_REQUEST_TYPE,
	ORDER_STATUS,
	PARTY_TYPE,
	PAYMENT_TYPE,
	QUOTATION_STATUS,
	ROOT_TYPE,
	SCHEDULE_STATUS,
} from "#/utils/constants";

export const RootTypeSchema = z.enum(ROOT_TYPE);
export const AccountTypeSchema = z.enum(ACCOUNT_TYPE);
export const DocStatusSchema = z.enum(DOC_STATUS);
export const OrderStatusSchema = z.enum(ORDER_STATUS);
export const InvoiceStatusSchema = z.enum(INVOICE_STATUS);
export const PaymentTypeSchema = z.enum(PAYMENT_TYPE);
export const DepreciationMethodSchema = z.enum(DEPRECIATION_METHOD);
export const AssetStatusSchema = z.enum(ASSET_STATUS);
export const ChargeTypeSchema = z.enum(CHARGE_TYPE);
export const JournalTypeSchema = z.enum(JOURNAL_TYPE);
export const QuotationStatusSchema = z.enum(QUOTATION_STATUS);
export const FiscalYearStatusSchema = z.enum(FISCAL_YEAR_STATUS);
export const DepreciationFrequencySchema = z.enum(DEPRECIATION_FREQUENCY);
export const ScheduleStatusSchema = z.enum(SCHEDULE_STATUS);
export const PartyTypeSchema = z.enum(PARTY_TYPE);
export const MaterialRequestTypeSchema = z.enum(MATERIAL_REQUEST_TYPE);
export const BankMatchStatusSchema = z.enum(BANK_MATCH_STATUS);
