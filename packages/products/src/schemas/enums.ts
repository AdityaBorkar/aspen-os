import { z } from "zod";

import {
	BARCODE_TYPE,
	ITEM_PRICE_STATUS,
	ITEM_STATUS,
	MATERIAL_REQUEST_TYPE,
	NAMING_MODE,
	PRICE_LIST_APPLICABILITY,
	VALUATION_METHOD,
	VARIANT_BASED_ON,
} from "#/utils/constants";

export const ItemStatusSchema = z.enum(Object.values(ITEM_STATUS));
export const NamingModeSchema = z.enum(Object.values(NAMING_MODE));
export const ValuationMethodSchema = z.enum(Object.values(VALUATION_METHOD));
export const MaterialRequestTypeSchema = z.enum(Object.values(MATERIAL_REQUEST_TYPE));
export const BarcodeTypeSchema = z.enum(Object.values(BARCODE_TYPE));
export const VariantBasedOnSchema = z.enum(Object.values(VARIANT_BASED_ON));
export const PriceListApplicabilitySchema = z.enum(Object.values(PRICE_LIST_APPLICABILITY));
export const ItemPriceStatusSchema = z.enum(Object.values(ITEM_PRICE_STATUS));
export {
	BARCODE_TYPE,
	ITEM_PRICE_STATUS,
	ITEM_STATUS,
	MATERIAL_REQUEST_TYPE,
	NAMING_MODE,
	PRICE_LIST_APPLICABILITY,
	VALUATION_METHOD,
	VARIANT_BASED_ON,
};
