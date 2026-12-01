import { z } from "zod";

import {
	BATCH_STATUS,
	DOC_STATUS,
	PICK_LIST_PURPOSE,
	RECONCILE_MODE,
	RECONCILIATION_PURPOSE,
	RESERVATION_STATUS,
	SERIAL_STATUS,
	STOCK_ENTRY_PURPOSE,
	VALUATION_METHOD,
	WAREHOUSE_TYPE,
} from "#/utils/constants";

export const WarehouseTypeSchema = z.enum(Object.values(WAREHOUSE_TYPE));
export const StockEntryPurposeSchema = z.enum(Object.values(STOCK_ENTRY_PURPOSE));
export const ReconciliationPurposeSchema = z.enum(Object.values(RECONCILIATION_PURPOSE));
export const PickListPurposeSchema = z.enum(Object.values(PICK_LIST_PURPOSE));
export const ReservationStatusSchema = z.enum(Object.values(RESERVATION_STATUS));
export const DocStatusSchema = z.enum(Object.values(DOC_STATUS));
export const SerialStatusSchema = z.enum(Object.values(SERIAL_STATUS));
export const BatchStatusSchema = z.enum(Object.values(BATCH_STATUS));
export const ValuationMethodSchema = z.enum(Object.values(VALUATION_METHOD));
export const ReconcileModeSchema = z.enum(Object.values(RECONCILE_MODE));
export {
	BATCH_STATUS,
	DOC_STATUS,
	PICK_LIST_PURPOSE,
	RECONCILIATION_PURPOSE,
	RECONCILE_MODE,
	RESERVATION_STATUS,
	SERIAL_STATUS,
	STOCK_ENTRY_PURPOSE,
	VALUATION_METHOD,
	WAREHOUSE_TYPE,
};
