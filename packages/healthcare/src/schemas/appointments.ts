import { z } from "zod";

import { BranchIdSchema } from "#/schemas/utils";

const AppointmentId = z.string().min(1, "Appointment ID is required");
export const BookAppointmentSchema = z.object({
	branchId: BranchIdSchema,
	daycare: z.optional(z.boolean()).default(false),
	durationMin: z.optional(z.number().int()),
	facilityId: z.optional(z.string()),
	note: z.optional(z.string()),
	patientId: z.string().min(1, "Patient ID is required"),
	practitionerId: z.string().min(1, "Practitioner ID is required"),
	pricelist: z.optional(z.string()).default("standard"),
	serviceId: z.optional(z.string()),
	slotStart: z.string().min(1, "Slot start is required"),
});
export type BookAppointmentInput = z.infer<typeof BookAppointmentSchema>;
export const AppointmentIdSchema = z.object({ id: AppointmentId });
export type AppointmentIdInput = z.infer<typeof AppointmentIdSchema>;
export const RescheduleAppointmentSchema = z.object({
	id: AppointmentId,
	reason: z.string().min(1, "Reschedule reason is required"),
	slotStart: z.string().min(1, "New slot start is required"),
});
export type RescheduleAppointmentInput = z.infer<typeof RescheduleAppointmentSchema>;
export const CancelAppointmentSchema = z.object({
	id: AppointmentId,
	reason: z.string().min(1, "Cancel reason is required"),
});
export type CancelAppointmentInput = z.infer<typeof CancelAppointmentSchema>;
export const ComputeSlotsSchema = z.object({
	branchId: BranchIdSchema,
	date: z.string().min(1, "Date is required"),
	facilityId: z.optional(z.string()),
	practitionerId: z.string().min(1, "Practitioner ID is required"),
});
export type ComputeSlotsInput = z.infer<typeof ComputeSlotsSchema>;
export const QueueQuerySchema = z.object({ branchId: BranchIdSchema });
export type QueueQueryInput = z.infer<typeof QueueQuerySchema>;
export const WalkinTokenSchema = z.object({
	branchId: BranchIdSchema,
	facilityId: z.optional(z.string()),
	patientId: z.optional(z.string()),
	practitionerId: z.optional(z.string()),
	walkin: z.optional(z.boolean()).default(false),
});
export type WalkinTokenInput = z.infer<typeof WalkinTokenSchema>;
export const CallNextSchema = z.object({
	branchId: BranchIdSchema,
	practitionerId: z.optional(z.string()),
});
export type CallNextInput = z.infer<typeof CallNextSchema>;
export const BookVideoSchema = z.object({
	branchId: BranchIdSchema,
	note: z.optional(z.string()),
	patientId: z.string().min(1, "Patient ID is required"),
	practitionerId: z.string().min(1, "Practitioner ID is required"),
	slotStart: z.string().min(1, "Slot start is required"),
});
export type BookVideoInput = z.infer<typeof BookVideoSchema>;
export const IssueRecallSchema = z.object({
	at: z.string().min(1, "Recall date is required"),
	branchId: BranchIdSchema,
	patientId: z.string().min(1, "Patient ID is required"),
	reason: z.string().min(1, "Recall reason is required"),
});
export type IssueRecallInput = z.infer<typeof IssueRecallSchema>;
export const IssueCertificateSchema = z.object({
	appointmentId: AppointmentId,
	body: z.string().min(1, "Certificate body is required"),
	branchId: BranchIdSchema,
	type: z.string().min(1, "Certificate type is required"),
});
export type IssueCertificateInput = z.infer<typeof IssueCertificateSchema>;
export const CreateAppointmentSchema = BookAppointmentSchema;
export type CreateAppointmentInput = z.infer<typeof CreateAppointmentSchema>;
export const UpdateAppointmentSchema = z.object({
	id: AppointmentId,
	patch: z.object({
		daycare: z.optional(z.boolean()),
		durationMin: z.optional(z.number().int()),
		facilityId: z.optional(z.string()),
		note: z.optional(z.string()),
		pricelist: z.optional(z.string()),
		serviceId: z.optional(z.string()),
		tele: z.optional(z.boolean()),
	}),
});
export type UpdateAppointmentInput = z.infer<typeof UpdateAppointmentSchema>;
export const AppointmentFiltersSchema = z.object({
	branchId: BranchIdSchema,
	date: z.optional(z.string()),
	facilityId: z.optional(z.string()),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	patientId: z.optional(z.string()),
	practitionerId: z.optional(z.string()),
	status: z.optional(z.string()),
});
export type AppointmentFiltersInput = z.infer<typeof AppointmentFiltersSchema>;
export const QueueTokenFiltersSchema = z.object({
	branchId: BranchIdSchema,
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	practitionerId: z.optional(z.string()),
	status: z.optional(z.string()),
});
export type QueueTokenFiltersInput = z.infer<typeof QueueTokenFiltersSchema>;
export const SlotSchema = z.object({
	reserved: z.optional(z.boolean()).default(false),
	slotStart: z.string(),
	taken: z.boolean(),
});
export type Slot = z.infer<typeof SlotSchema>;
export { AppointmentFiltersSchema as AppointmentListSchema };
export const VideoSessionFiltersSchema = z.object({
	appointmentId: z.optional(z.string()),
	branchId: BranchIdSchema,
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
});
export type VideoSessionFiltersInput = z.infer<typeof VideoSessionFiltersSchema>;
export const CertificateFiltersSchema = z.object({
	appointmentId: z.optional(z.string()),
	branchId: BranchIdSchema,
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	patientId: z.optional(z.string()),
});
export type CertificateFiltersInput = z.infer<typeof CertificateFiltersSchema>;
export const RecallListSchema = z.object({
	branchId: BranchIdSchema,
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	patientId: z.optional(z.string()),
});
export type RecallListInput = z.infer<typeof RecallListSchema>;
