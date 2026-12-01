import { z } from "zod";

import { LabOrderStatusSchema, RadioOrderStatusSchema } from "#/schemas/enums";
import { BranchIdSchema, PaginationSchema } from "#/schemas/utils";

const Id = z.string().min(1, "ID is required");
const ReferenceRangeSchema = z.object({
	ageMax: z.optional(z.number()),
	ageMin: z.optional(z.number()),
	high: z.number(),
	low: z.number(),
	sex: z.optional(z.enum(["M", "F", "any"])),
});
export const TestMasterSchema = z.object({
	active: z.optional(z.boolean()),
	branchId: BranchIdSchema,
	code: z.string().min(1, "Test code is required"),
	method: z.optional(z.string()),
	name: z.string().min(1, "Test name is required"),
	price: z.optional(z.number()),
	ranges: z.optional(z.array(ReferenceRangeSchema)),
	refHigh: z.optional(z.number()),
	refLow: z.optional(z.number()),
	referenceUomCategory: z.optional(z.string()),
	referenceUomId: z.optional(z.string()),
	specimen: z.optional(z.string()),
	turnaroundHrs: z.optional(z.number()),
	units: z.optional(z.string()),
});
export const PanelSchema = z.object({
	branchId: BranchIdSchema,
	name: z.string().min(1, "Panel name is required"),
	testIds: z.array(Id),
});
export const OrderLabsSchema = z.object({
	branchId: BranchIdSchema,
	dx: z.optional(z.string()),
	encounterId: z.optional(z.string()),
	patientId: Id,
	payer: z.optional(z.string()),
	priority: z.enum(["routine", "urgent", "stat"]),
	tests: z.array(Id),
});
export const SampleCollectSchema = z.object({
	barcode: z.string().min(1, "Barcode is required"),
	branchId: BranchIdSchema,
	collectedAt: z.optional(z.string()),
	collectedBy: Id,
	orderId: Id,
});
export const SampleReceiveSchema = z.object({
	barcode: z.string().min(1, "Barcode is required"),
	branchId: BranchIdSchema,
	condition: z.optional(z.enum(["ok", "hemolysed", "insufficient", "clotted", "mislabeled"])),
	receivedAt: z.optional(z.string()),
	receivedBy: Id,
});
export const SampleRejectSchema = z.object({
	barcode: z.string().min(1, "Barcode is required"),
	branchId: BranchIdSchema,
	note: z.optional(z.string()),
	reason: z.enum(["hemolysed", "insufficient", "clotted", "mislabeled", "other"]),
	rejectedBy: Id,
});
export const AddOnTestSchema = z.object({
	branchId: BranchIdSchema,
	orderId: Id,
	requestedBy: Id,
	tests: z.array(Id),
});
export const TatReportSchema = z.object({
	branchId: BranchIdSchema,
	from: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	to: z.optional(z.string()),
});
export const ResultEntrySchema = z.object({
	branchId: BranchIdSchema,
	enteredBy: Id,
	flag: z.optional(z.enum(["normal", "L", "H", "critical"])),
	orderId: Id,
	testCode: Id,
	value: z.string().min(1, "Result value is required"),
});
export const CriticalAckSchema = z.object({
	ackBy: Id,
	branchId: BranchIdSchema,
	note: z.optional(z.string()),
	orderId: Id,
	testCode: Id,
});
export const AuthorizeSchema = z.object({
	authorizedBy: Id,
	branchId: BranchIdSchema,
	orderId: Id,
	role: z.string().min(1, "Authorizer role is required"),
});
export const DeliverSchema = z.object({
	branchId: BranchIdSchema,
	channel: z.optional(z.enum(["print", "whatsapp", "email", "portal"])),
	orderId: Id,
});
export const RadioBookSchema = z.object({
	branchId: BranchIdSchema,
	patientId: Id,
	referredBy: z.optional(z.string()),
	service: z.string().min(1, "Service is required"),
	slot: z.string().min(1, "Slot is required"),
});
export const RadioRescheduleSchema = z.object({
	bookingId: Id,
	branchId: BranchIdSchema,
	newSlot: z.string().min(1, "New slot is required"),
	reason: z.optional(z.string()),
	supervisorOverrideBy: z.optional(z.string()),
});
export const RadioCheckinSchema = z.object({
	bookingId: Id,
	branchId: BranchIdSchema,
});
export const RadioReportAttachSchema = z.object({
	bookingId: Id,
	branchId: BranchIdSchema,
	dmsFileId: z.string().min(1, "dms.file id is required"),
	impression: z.optional(z.string()),
});
export const RadioAuthorizeSchema = z.object({
	authorizedBy: Id,
	bookingId: Id,
	branchId: BranchIdSchema,
	version: z.optional(z.number().int()),
});
export const QcLogSchema = z.object({
	branchId: BranchIdSchema,
	deviations: z.optional(z.string()),
	equipment: z.string().min(1, "Equipment is required"),
	loggedBy: Id,
	param: z.string().min(1, "Parameter is required"),
	reagentLots: z.optional(z.array(z.string())),
	status: z.enum(["pass", "flag", "fail"]),
	testFamily: z.optional(z.string()),
	value: z.string(),
});
export const CancelOrderSchema = z.object({
	bookingId: z.optional(z.string()),
	branchId: BranchIdSchema,
	cancelledBy: Id,
	orderId: z.optional(z.string()),
	reason: z.string().min(1, "Cancel reason is required"),
});
export const DiagnosticsIdSchema = z.object({
	branchId: BranchIdSchema,
	id: Id,
});
export const ProcessingStartSchema = z.object({
	branchId: BranchIdSchema,
	orderId: Id,
	startedBy: Id,
});
export const CreateLabTestSchema = TestMasterSchema;
export const UpdateLabTestSchema = z.object({
	code: Id,
	name: z.optional(z.string().min(1)),
	price: z.optional(z.nullable(z.number())),
	refHigh: z.optional(z.nullable(z.number())),
	refLow: z.optional(z.nullable(z.number())),
	referenceUomCategory: z.optional(z.nullable(z.string())),
	referenceUomId: z.optional(z.nullable(z.string())),
	specimen: z.optional(z.nullable(z.string())),
	turnaroundHrs: z.optional(z.nullable(z.number())),
});
export const LabTestFiltersSchema = z.object({
	branchId: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	name: z.optional(z.string()),
	offset: z.optional(z.number().int()),
});
export const CreateLabPanelSchema = PanelSchema;
export const UpdateLabPanelSchema = z.object({
	id: Id,
	name: z.optional(z.string().min(1)),
	testIds: z.optional(z.array(Id)),
});
export const LabPanelFiltersSchema = z.object({
	branchId: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
});
export const CreateLabOrderSchema = OrderLabsSchema;
export const UpdateLabOrderSchema = z.object({
	dx: z.optional(z.nullable(z.string())),
	id: Id,
	payer: z.optional(z.nullable(z.string())),
	priority: z.optional(z.enum(["routine", "urgent", "stat"])),
	status: z.optional(LabOrderStatusSchema),
});
export const LabOrderFiltersSchema = z.object({
	branchId: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	patientId: z.optional(z.string()),
	priority: z.optional(z.enum(["routine", "urgent", "stat"])),
	status: z.optional(LabOrderStatusSchema),
});
export const CreateLabSampleSchema = SampleCollectSchema;
export const UpdateLabSampleSchema = z.object({
	barcode: Id,
	receivedAt: z.optional(z.string()),
	status: z.optional(z.string()),
});
export const LabSampleFiltersSchema = z.object({
	branchId: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	orderId: z.optional(z.string()),
});
export const CreateLabResultSchema = ResultEntrySchema;
export const LabResultFiltersSchema = z.object({
	branchId: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	orderId: z.optional(z.string()),
	testCode: z.optional(z.string()),
});
export const CreateRadioBookingSchema = RadioBookSchema;
export const UpdateRadioBookingSchema = z.object({
	bookingNo: z.optional(z.string()),
	id: Id,
	referredBy: z.optional(z.nullable(z.string())),
	service: z.optional(z.string().min(1)),
	slot: z.optional(z.string().min(1)),
	status: z.optional(RadioOrderStatusSchema),
});
export const RadioBookingFiltersSchema = z.object({
	branchId: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	patientId: z.optional(z.string()),
	service: z.optional(z.string()),
	status: z.optional(RadioOrderStatusSchema),
});
export const CreateRadioReportSchema = RadioReportAttachSchema;
export const UpdateRadioReportSchema = z.object({
	bookingId: z.optional(Id),
	id: Id,
	impression: z.optional(z.nullable(z.string())),
	status: z.optional(z.string()),
});
export const RadioReportFiltersSchema = z.object({
	bookingId: z.optional(z.string()),
	branchId: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
});
export const CreateQcLogSchema = QcLogSchema;
export const QcLogFiltersSchema = z.object({
	branchId: z.optional(z.string()),
	equipment: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	status: z.optional(z.enum(["pass", "fail"])),
});
export const LabTestPatchSchema = UpdateLabTestSchema.partial();
export const LabOrderPatchSchema = UpdateLabOrderSchema.partial();
export const RadioBookingPatchSchema = UpdateRadioBookingSchema.partial();
export { PaginationSchema };
export type TestMasterInput = z.infer<typeof TestMasterSchema>;
export type ReferenceRange = z.infer<typeof ReferenceRangeSchema>;
export type PanelInput = z.infer<typeof PanelSchema>;
export type OrderLabsInput = z.infer<typeof OrderLabsSchema>;
export type SampleCollectInput = z.infer<typeof SampleCollectSchema>;
export type SampleReceiveInput = z.infer<typeof SampleReceiveSchema>;
export type SampleRejectInput = z.infer<typeof SampleRejectSchema>;
export type AddOnTestInput = z.infer<typeof AddOnTestSchema>;
export type TatReportInput = z.infer<typeof TatReportSchema>;
export type ResultEntryInput = z.infer<typeof ResultEntrySchema>;
export type CriticalAckInput = z.infer<typeof CriticalAckSchema>;
export type AuthorizeInput = z.infer<typeof AuthorizeSchema>;
export type DeliverInput = z.infer<typeof DeliverSchema>;
export type RadioBookInput = z.infer<typeof RadioBookSchema>;
export type RadioRescheduleInput = z.infer<typeof RadioRescheduleSchema>;
export type RadioCheckinInput = z.infer<typeof RadioCheckinSchema>;
export type RadioReportAttachInput = z.infer<typeof RadioReportAttachSchema>;
export type RadioAuthorizeInput = z.infer<typeof RadioAuthorizeSchema>;
export type QcLogInput = z.infer<typeof QcLogSchema>;
export type CancelOrderInput = z.infer<typeof CancelOrderSchema>;
export type DiagnosticsIdInput = z.infer<typeof DiagnosticsIdSchema>;
export type ProcessingStartInput = z.infer<typeof ProcessingStartSchema>;
export type UpdateLabTestInput = z.infer<typeof UpdateLabTestSchema>;
export type LabTestFilters = z.infer<typeof LabTestFiltersSchema>;
export type UpdateLabPanelInput = z.infer<typeof UpdateLabPanelSchema>;
export type LabPanelFilters = z.infer<typeof LabPanelFiltersSchema>;
export type UpdateLabOrderInput = z.infer<typeof UpdateLabOrderSchema>;
export type LabOrderFilters = z.infer<typeof LabOrderFiltersSchema>;
export type UpdateLabSampleInput = z.infer<typeof UpdateLabSampleSchema>;
export type LabSampleFilters = z.infer<typeof LabSampleFiltersSchema>;
export type LabResultFilters = z.infer<typeof LabResultFiltersSchema>;
export type UpdateRadioBookingInput = z.infer<typeof UpdateRadioBookingSchema>;
export type RadioBookingFilters = z.infer<typeof RadioBookingFiltersSchema>;
export type UpdateRadioReportInput = z.infer<typeof UpdateRadioReportSchema>;
export type RadioReportFilters = z.infer<typeof RadioReportFiltersSchema>;
export type QcLogFilters = z.infer<typeof QcLogFiltersSchema>;
