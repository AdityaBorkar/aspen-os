import { z } from "zod";

import {
	DocStatusSchema,
	PickListPurposeSchema,
	ReconcileModeSchema,
	ReconciliationPurposeSchema,
	ReservationStatusSchema,
} from "#/schemas/enums";
import {
	DateStringSchema,
	DocActionSchema,
	IdSchema,
	PaginationSchema,
	PositiveQuantitySchema,
	QuantitySchema,
	SerialNosSchema,
} from "#/schemas/utils";
import { DEFAULT_DIFFERENCE_ACCOUNT } from "#/utils/constants";

export const ReconciliationItemSchema = z.object({
	batchNo: z.optional(z.nullable(z.string())),
	itemId: IdSchema,
	qty: z.optional(z.nullable(QuantitySchema)),
	reconcileMode: z.optional(z.nullable(ReconcileModeSchema)),
	serialNos: SerialNosSchema,
	valuationRate: z.optional(z.nullable(PositiveQuantitySchema)),
	warehouseId: IdSchema,
});
export type ReconciliationItemInput = z.infer<typeof ReconciliationItemSchema>;
export const CreateReconciliationSchema = z.object({
	differenceAccount: z
		.optional(z.string().min(1, "Difference account is required"))
		.default(DEFAULT_DIFFERENCE_ACCOUNT),
	items: z.array(ReconciliationItemSchema).min(1, "At least one item is required"),
	postingDate: DateStringSchema,
	postingTime: z.optional(z.nullable(z.string())),
	purpose: ReconciliationPurposeSchema,
});
export type CreateReconciliationInput = z.infer<typeof CreateReconciliationSchema>;
export const AddReconciliationItemsSchema = z.object({
	id: IdSchema,
	items: z.array(ReconciliationItemSchema).min(1, "At least one item is required"),
});
export type AddReconciliationItemsInput = z.infer<typeof AddReconciliationItemsSchema>;
export const UpdateReconciliationSchema = z.object({
	differenceAccount: z.optional(z.string().min(1, "Difference account is required")),
	items: z.optional(z.array(ReconciliationItemSchema)),
	postingDate: z.optional(DateStringSchema),
	postingTime: z.optional(z.nullable(z.string())),
});
export type UpdateReconciliationInput = z.infer<typeof UpdateReconciliationSchema>;
export const SubmitReconciliationSchema = DocActionSchema;
export type SubmitReconciliationInput = z.infer<typeof SubmitReconciliationSchema>;
export const ReconciliationFiltersSchema = z.object({
	...PaginationSchema.shape,
	purpose: z.optional(ReconciliationPurposeSchema),
	status: z.optional(DocStatusSchema),
});
export type ReconciliationFiltersInput = z.infer<typeof ReconciliationFiltersSchema>;
export const CreateReservationSchema = z.object({
	itemId: IdSchema,
	pickListId: z.optional(z.nullable(IdSchema)),
	reservedQty: PositiveQuantitySchema,
	salesOrderId: z.optional(z.nullable(IdSchema)),
	salesOrderItemId: z.optional(z.nullable(IdSchema)),
	warehouseId: IdSchema,
});
export type CreateReservationInput = z.infer<typeof CreateReservationSchema>;
export const ConsumeReservationSchema = z.object({
	id: IdSchema,
	qty: QuantitySchema,
});
export type ConsumeReservationInput = z.infer<typeof ConsumeReservationSchema>;
export const ReservationFiltersSchema = z.object({
	...PaginationSchema.shape,
	itemId: z.optional(z.nullable(IdSchema)),
	salesOrderId: z.optional(z.nullable(IdSchema)),
	status: z.optional(ReservationStatusSchema),
	warehouseId: z.optional(z.nullable(IdSchema)),
});
export type ReservationFiltersInput = z.infer<typeof ReservationFiltersSchema>;
export const PickListItemSchema = z.object({
	batchNo: z.optional(z.nullable(z.string())),
	itemId: IdSchema,
	materialRequestId: z.optional(z.nullable(z.string())),
	qty: QuantitySchema,
	salesOrderId: z.optional(z.nullable(IdSchema)),
	salesOrderItemId: z.optional(z.nullable(IdSchema)),
	serialNos: SerialNosSchema,
	warehouseId: z.optional(z.nullable(IdSchema)),
});
export type PickListItemInput = z.infer<typeof PickListItemSchema>;
export const CreatePickListSchema = z.object({
	items: z.array(PickListItemSchema).min(1, "At least one item is required"),
	parentWarehouseId: z.optional(z.nullable(IdSchema)),
	promptQty: z.optional(z.boolean()).default(false),
	purpose: z.optional(PickListPurposeSchema).default("delivery"),
	scanMode: z.optional(z.boolean()).default(false),
});
export type CreatePickListInput = z.infer<typeof CreatePickListSchema>;
export const UpdatePickListSchema = z.object({
	items: z.optional(z.array(PickListItemSchema)),
	parentWarehouseId: z.optional(z.nullable(IdSchema)),
	promptQty: z.optional(z.boolean()),
	scanMode: z.optional(z.boolean()),
});
export type UpdatePickListInput = z.infer<typeof UpdatePickListSchema>;
export const UpdatePickedQtySchema = z.object({
	id: IdSchema,
	lines: z
		.array(
			z.object({
				pickItemId: IdSchema,
				pickedQty: QuantitySchema,
			}),
		)
		.min(1, "At least one line is required"),
});
export type UpdatePickedQtyInput = z.infer<typeof UpdatePickedQtySchema>;
export const PickListFiltersSchema = z.object({
	...PaginationSchema.shape,
	purpose: z.optional(PickListPurposeSchema),
	status: z.optional(DocStatusSchema),
});
export type PickListFiltersInput = z.infer<typeof PickListFiltersSchema>;
export const SuggestPickLocationsSchema = z.object({
	items: z
		.array(
			z.object({
				batchNo: z.optional(z.nullable(z.string())),
				itemId: IdSchema,
				qty: PositiveQuantitySchema,
			}),
		)
		.min(1, "At least one item is required"),
	parentWarehouseId: z.optional(z.nullable(IdSchema)),
});
export type SuggestPickLocationsInput = z.infer<typeof SuggestPickLocationsSchema>;
export const ReleaseReservationsSchema = z.object({
	ids: z.array(IdSchema).min(1, "At least one reservation is required"),
});
export type ReleaseReservationsInput = z.infer<typeof ReleaseReservationsSchema>;
export const CreatePutawayRuleSchema = z.object({
	capacity: QuantitySchema,
	capacityUom: z.string().min(1, "Capacity UOM is required"),
	itemId: IdSchema,
	priority: z.optional(PositiveQuantitySchema).default(1),
	warehouseId: IdSchema,
});
export type CreatePutawayRuleInput = z.infer<typeof CreatePutawayRuleSchema>;
export const UpdatePutawayRuleSchema = z.object({
	capacity: z.optional(QuantitySchema),
	capacityUom: z.optional(z.string().min(1, "Capacity UOM is required")),
	isDisabled: z.optional(z.boolean()),
	priority: z.optional(PositiveQuantitySchema),
});
export type UpdatePutawayRuleInput = z.infer<typeof UpdatePutawayRuleSchema>;
export const PutawayRuleFiltersSchema = z.object({
	...PaginationSchema.shape,
	includeDisabled: z.optional(z.boolean()).default(false),
	itemId: z.optional(z.nullable(IdSchema)),
	warehouseId: z.optional(z.nullable(IdSchema)),
});
export type PutawayRuleFiltersInput = z.infer<typeof PutawayRuleFiltersSchema>;
