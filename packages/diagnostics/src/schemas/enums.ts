import { z } from "zod";

import { LAB_ORDER_STATUS, RADIO_ORDER_STATUS } from "#/utils/constants";

export const LabOrderStatusSchema = z.enum(Object.values(LAB_ORDER_STATUS));
export const RadioOrderStatusSchema = z.enum(Object.values(RADIO_ORDER_STATUS));
export { LAB_ORDER_STATUS, RADIO_ORDER_STATUS } from "#/utils/constants";
