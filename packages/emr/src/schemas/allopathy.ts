import { z } from "zod";

import { ConditionVerificationStatusSchema } from "#/schemas/enums";
import { BranchIdSchema } from "#/schemas/utils";

const requiredText = (label: string) => z.string().min(1, `${label} is required`);
const DiagnosisEntrySchema = z.object({
	code: requiredText("Diagnosis code"),
	label: z.optional(z.string().max(500)),
	system: z.enum(["ICD11", "TM2", "NAMASTE"]),
});
const CreateSoapNoteSchema = z.object({
	assessment: requiredText("Assessment"),
	branchId: BranchIdSchema,
	diagnoses: z
		.array(DiagnosisEntrySchema)
		.min(1, "At least one diagnosis is required before prescribing"),
	encounterId: requiredText("Encounter"),
	objective: requiredText("Objective"),
	patientId: requiredText("Patient"),
	plan: requiredText("Plan"),
	subjective: requiredText("Subjective"),
});
const UpdateSoapNoteSchema = CreateSoapNoteSchema.partial();
const CreateExamFindingSchema = z.object({
	branchId: BranchIdSchema,
	encounterId: requiredText("Encounter"),
	finding: requiredText("Finding"),
	patientId: requiredText("Patient"),
	severity: z.optional(z.enum(["mild", "moderate", "severe"])),
	system: z.enum([
		"general",
		"cvs",
		"rs",
		"cns",
		"abdomen",
		"ent",
		"eye",
		"skin",
		"mskus",
		"other",
	]),
});
const UpdateExamFindingSchema = CreateExamFindingSchema.partial();
const CreateChronicLogSchema = z.object({
	antifungals: z.optional(z.string().max(1000)),
	bpDys: z.optional(z.number().min(0).max(300)),
	bpSys: z.optional(z.number().min(0).max(400)),
	branchId: BranchIdSchema,
	condition: z.enum([
		"diabetes",
		"hypertension",
		"tb",
		"antenatal",
		"asthma",
		"copd",
		"epilepsy",
		"ckd",
		"thyroid",
		"other",
	]),
	encounterId: z.optional(z.string().min(1)),
	fundalHeightCm: z.optional(z.number().min(0).max(60)),
	hba1c: z.optional(z.number().min(0).max(30)),
	parameter: requiredText("Parameter"),
	patientId: requiredText("Patient"),
	unit: requiredText("Unit"),
	value: z.number("Value must be a number"),
});
const UpdateChronicLogSchema = CreateChronicLogSchema.partial();
const CreateImmunizationSchema = z.object({
	branchId: BranchIdSchema,
	doseNo: z.number().min(1, "Dose number must be at least 1"),
	dueDate: z.optional(z.string().min(1)),
	givenAt: z.optional(z.string().min(1)),
	patientId: requiredText("Patient"),
	status: z.enum(["Due", "Given", "Overdue"]),
	vaccine: requiredText("Vaccine"),
});
const UpdateImmunizationSchema = CreateImmunizationSchema.partial();
const CreateRegisterEntrySchema = z.object({
	branchId: BranchIdSchema,
	diagnoses: z.optional(z.array(DiagnosisEntrySchema)),
	encounterId: z.optional(z.string().min(1)),
	notes: z.optional(z.string().max(2000)),
	patientId: requiredText("Patient"),
	registerType: z.enum(["opd", "casualty", "tele", "followup"]),
	status: z.enum(["Draft", "Final"]),
});
const UpdateRegisterEntrySchema = CreateRegisterEntrySchema.partial();
const CreateTriageEntrySchema = z.object({
	// Canonical diastolic alias (HEALTHCARE-SPEC §6): the bp_dys column typo
	// is never renamed in place; new callers may pass bpDia instead.
	// Normalization prefers bpDys, then bpDia.
	bpDia: z.optional(z.number().min(0).max(300)),
	bpDys: z.optional(z.number().min(0).max(300)),
	bpSys: z.optional(z.number().min(0).max(400)),
	branchId: BranchIdSchema,
	encounterId: z.optional(z.string().min(1)),
	painScore: z.optional(z.number().min(0).max(10)),
	patientId: requiredText("Patient"),
	priority: z.enum(["routine", "urgent", "emergency"]),
	pulse: z.optional(z.number().min(0).max(300)),
	rr: z.optional(z.number().min(0).max(120)),
	spo2: z.optional(z.number().min(0).max(100)),
	tempC: z.optional(z.number().min(25).max(46)),
});
const UpdateTriageEntrySchema = CreateTriageEntrySchema.partial();
const SoapNoteFiltersSchema = z.object({
	branchId: BranchIdSchema,
	encounterId: z.optional(z.string().min(1)),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	patientId: z.optional(z.string().min(1)),
});
const AllopathyFiltersSchema = z.object({
	branchId: BranchIdSchema,
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	patientId: z.optional(z.string().min(1)),
});
const ProblemStatusSchema = z.enum(["active", "resolved"]);
const CreateProblemSchema = z.object({
	branchId: BranchIdSchema,
	code: requiredText("ICD-11 code"),
	encounterId: z.optional(z.string().min(1)),
	label: z.optional(z.string().max(500)),
	patientId: requiredText("Patient"),
	status: ProblemStatusSchema,
	system: z.enum(["ICD11", "TM2", "NAMASTE"]),
	// Canonical alias (HEALTHCARE-SPEC §§3.2, 5): seeds
	// healthcare_condition.verification_status on dual-write; defaults to
	// unconfirmed when absent.
	verificationStatus: z.optional(ConditionVerificationStatusSchema),
});
const UpdateProblemSchema = z.object({
	encounterId: z.optional(z.string().min(1)),
	problemId: requiredText("Problem"),
	status: ProblemStatusSchema,
});
const ProblemListFiltersSchema = z.object({
	branchId: BranchIdSchema,
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	patientId: requiredText("Patient"),
	status: z.optional(ProblemStatusSchema),
});
const CheckInteractionSchema = z.object({
	acknowledged: z.optional(z.array(z.string().min(1))).default([]),
	allergies: z.optional(z.array(z.string().min(1))).default([]),
	branchId: BranchIdSchema,
	drugs: z.array(requiredText("Drug")).min(1, "Add at least one drug"),
	encounterId: z.optional(z.string().min(1)),
	patientId: requiredText("Patient"),
});
export {
	AllopathyFiltersSchema,
	CheckInteractionSchema,
	CreateChronicLogSchema,
	CreateProblemSchema,
	CreateExamFindingSchema,
	CreateImmunizationSchema,
	CreateRegisterEntrySchema,
	CreateSoapNoteSchema,
	CreateTriageEntrySchema,
	DiagnosisEntrySchema,
	ProblemListFiltersSchema,
	SoapNoteFiltersSchema,
	UpdateProblemSchema,
	UpdateChronicLogSchema,
	UpdateExamFindingSchema,
	UpdateImmunizationSchema,
	UpdateRegisterEntrySchema,
	UpdateSoapNoteSchema,
	UpdateTriageEntrySchema,
};
export type {
	AllopathyFiltersInput as AllopathyFilters,
	CheckInteractionInput,
	ChronicLogInput as CreateChronicLogInput,
	ExamFindingInput as CreateExamFindingInput,
	ImmunizationInput as CreateImmunizationInput,
	RegisterEntryInput as CreateRegisterEntryInput,
	SoapNoteFiltersInput as SoapNoteFilters,
	SoapNoteInput as CreateSoapNoteInput,
	ProblemInput as CreateProblemInput,
	ProblemListFiltersInput as ProblemListFilters,
	TriageEntryInput as CreateTriageEntryInput,
	UpdateChronicLogInput,
	UpdateExamFindingInput,
	UpdateImmunizationInput,
	UpdateRegisterEntryInput,
	UpdateSoapNoteInput,
	UpdateTriageEntryInput,
};
type SoapNoteInput = z.infer<typeof CreateSoapNoteSchema>;
type UpdateSoapNoteInput = z.infer<typeof UpdateSoapNoteSchema>;
type ExamFindingInput = z.infer<typeof CreateExamFindingSchema>;
type UpdateExamFindingInput = z.infer<typeof UpdateExamFindingSchema>;
type ChronicLogInput = z.infer<typeof CreateChronicLogSchema>;
type UpdateChronicLogInput = z.infer<typeof UpdateChronicLogSchema>;
type ImmunizationInput = z.infer<typeof CreateImmunizationSchema>;
type UpdateImmunizationInput = z.infer<typeof UpdateImmunizationSchema>;
type RegisterEntryInput = z.infer<typeof CreateRegisterEntrySchema>;
type UpdateRegisterEntryInput = z.infer<typeof UpdateRegisterEntrySchema>;
type TriageEntryInput = z.infer<typeof CreateTriageEntrySchema>;
type UpdateTriageEntryInput = z.infer<typeof UpdateTriageEntrySchema>;
type SoapNoteFiltersInput = z.infer<typeof SoapNoteFiltersSchema>;
type AllopathyFiltersInput = z.infer<typeof AllopathyFiltersSchema>;
type CheckInteractionInput = z.infer<typeof CheckInteractionSchema>;
type ProblemInput = z.infer<typeof CreateProblemSchema>;
type ProblemListFiltersInput = z.infer<typeof ProblemListFiltersSchema>;
