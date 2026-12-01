import { z } from "zod";

import { BranchIdSchema, IdSchema, NameSchema, PhoneSchema } from "#/schemas/utils";

export const CreatePatientSchema = z.object({
	abha: z.optional(z.string()),
	allergies: z.optional(z.array(z.string())).default([]),
	branchId: BranchIdSchema,
	dob: z.optional(z.string()),
	fullName: NameSchema,
	gender: z.optional(z.enum(["male", "female", "other"])),
	guardian: z.optional(z.string()),
	language: z.optional(z.string()).default("en"),
	phone: PhoneSchema,
});
export const UpdatePatientSchema = z.object({
	abha: z.optional(z.string()),
	branchId: BranchIdSchema,
	dob: z.optional(z.string()),
	fullName: z.optional(NameSchema),
	gender: z.optional(z.enum(["male", "female", "other"])),
	guardian: z.optional(z.string()),
	id: IdSchema,
	language: z.optional(z.string()),
	phone: z.optional(z.string().min(7).max(20)),
	status: z.optional(z.string()),
});
export const PatientFiltersSchema = z.object({
	branchId: BranchIdSchema,
	limit: z.optional(z.number().int()),
	name: z.optional(z.string()),
	offset: z.optional(z.number().int()),
	phone: z.optional(z.string()),
});
export const DedupeCheckSchema = z.object({
	abha: z.optional(z.string()),
	branchId: BranchIdSchema,
	phone: z.optional(z.string()),
});
export const PatientIdSchema = z.object({
	id: IdSchema,
});
export const CreateFamilyLinkSchema = z.object({
	branchId: BranchIdSchema,
	linkedName: NameSchema,
	linkedPhone: z.optional(z.string()),
	patientId: z.string().min(1, "Patient ID is required"),
	relation: z.string().min(1, "Relation is required"),
});
export const CreateAllergySchema = z.object({
	branchId: BranchIdSchema,
	name: z.string().min(1, "Allergy name is required"),
	note: z.optional(z.string()),
	patientId: z.string().min(1, "Patient ID is required"),
	reaction: z.optional(z.string().max(500)),
	severity: z.enum(["mild", "moderate", "severe"]),
});
export const CreateFlagSchema = z.object({
	branchId: BranchIdSchema,
	label: z.string().min(1, "Flag label is required"),
	level: z.enum(["info", "watch", "critical"]),
	patientId: z.string().min(1, "Patient ID is required"),
});
export const LogCommunicationSchema = z.object({
	branchId: BranchIdSchema,
	channel: z.enum(["sms", "call", "whatsapp", "email", "in-person"]),
	message: z.string().min(1, "Message is required"),
	patientId: z.string().min(1, "Patient ID is required"),
});
export const EnrolRecallSchema = z.object({
	at: z.string().min(1, "Recall date is required"),
	branchId: BranchIdSchema,
	patientId: z.string().min(1, "Patient ID is required"),
	reason: z.string().min(1, "Recall reason is required"),
});
export const RequestMergeSchema = z.object({
	branchId: BranchIdSchema,
	duplicateId: z.string().min(1, "Duplicate patient ID is required"),
	primaryId: z.string().min(1, "Primary patient ID is required"),
	reason: z.optional(z.string()),
});
export const ApproveMergeSchema = z.object({
	id: z.string().min(1, "Merge request ID is required"),
});
export type CreatePatientInput = z.infer<typeof CreatePatientSchema>;
export type UpdatePatientInput = z.infer<typeof UpdatePatientSchema>;
export type PatientFilters = z.infer<typeof PatientFiltersSchema>;
export type DedupeCheckInput = z.infer<typeof DedupeCheckSchema>;
export type PatientId = z.infer<typeof PatientIdSchema>;
export type CreateFamilyLinkInput = z.infer<typeof CreateFamilyLinkSchema>;
export type CreateAllergyInput = z.infer<typeof CreateAllergySchema>;
export type CreateFlagInput = z.infer<typeof CreateFlagSchema>;
export type LogCommunicationInput = z.infer<typeof LogCommunicationSchema>;
export type EnrolRecallInput = z.infer<typeof EnrolRecallSchema>;
export type RequestMergeInput = z.infer<typeof RequestMergeSchema>;
export type ApproveMergeInput = z.infer<typeof ApproveMergeSchema>;
