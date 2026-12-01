import { z } from "zod";

import { BATCH_STATUS, GRN_STATUS, PO_STATUS, SALE_STATUS } from "#/utils/constants";

export const BatchStatusSchema = z.enum(Object.values(BATCH_STATUS));
export const GrnStatusSchema = z.enum(Object.values(GRN_STATUS));
export const PoStatusSchema = z.enum(Object.values(PO_STATUS));
export const SaleStatusSchema = z.enum(Object.values(SALE_STATUS));
export { BATCH_STATUS, GRN_STATUS, PO_STATUS, SALE_STATUS } from "#/utils/constants";
