import { z } from "zod";

import { BranchIdSchema } from "#/schemas/utils";

const requiredText = (label: string) => z.string().min(1, `${label} is required`);
const CreatePsychAssessmentSchema = z.object({
	branchId: BranchIdSchema,
	chiefComplaint: requiredText("Chief complaint"),
	encounterId: requiredText("Encounter"),
	history: requiredText("History"),
	impression: requiredText("Impression"),
	mentalStatusExam: requiredText("Mental status exam"),
	patientId: requiredText("Patient"),
});
const UpdatePsychAssessmentSchema = CreatePsychAssessmentSchema.partial();
const PsychScaleSchema = z.enum([
	"PHQ9",
	"GAD7",
	"YMRS",
	"HAMD",
	"HAMA",
	"MMSE",
	"MoCA",
	"AUDIT",
	"DAST",
]);
const CreateScaleResultSchema = z.object({
	assessmentId: z.optional(z.string().min(1)),
	branchId: BranchIdSchema,
	encounterId: requiredText("Encounter"),
	maxScore: z.number().min(1),
	override: z.optional(z.boolean()),
	overrideReason: z.optional(z.string().max(1000)),
	patientId: requiredText("Patient"),
	scale: PsychScaleSchema,
	score: z.number("Score must be a number").min(0),
});
const CreateRiskScreenSchema = z.object({
	branchId: BranchIdSchema,
	encounterId: requiredText("Encounter"),
	factors: z.array(requiredText("Risk factor")).min(1, "Record at least one risk factor"),
	level: z.enum(["Low", "Moderate", "High"]),
	patientId: requiredText("Patient"),
});
const CreateSafetyPlanSchema = z.object({
	branchId: BranchIdSchema,
	contacts: z.array(requiredText("Contact")).min(1, "Add at least one emergency contact"),
	copingStrategies: requiredText("Coping strategies"),
	encounterId: requiredText("Encounter"),
	meansRestriction: requiredText("Means restriction"),
	patientId: requiredText("Patient"),
	warningSigns: requiredText("Warning signs"),
});
const CreateSeniorAlertSchema = z.object({
	branchId: BranchIdSchema,
	encounterId: z.optional(z.string().min(1)),
	patientId: requiredText("Patient"),
	reason: requiredText("Reason"),
});
const BookCounsellingSchema = z.object({
	branchId: BranchIdSchema,
	// Deprecated by D5: no consent gate reads this. Retained as an optional
	// charting note reference so older callers keep validating; the value lands
	// in payload only and never blocks booking.
	consentId: z.optional(z.string().min(1)),
	date: requiredText("Date"),
	durationMins: z.union([z.literal(30), z.literal(45), z.literal(60)]),
	encounterId: z.optional(z.string().min(1)),
	link: z.optional(z.string().max(2000)),
	mode: z.enum(["in-person", "tele"]),
	notes: z.optional(z.string().max(2000)),
	patientId: requiredText("Patient"),
	patientIsMinor: z.optional(z.boolean()),
});
const CreateWithdrawalChartSchema = z.object({
	branchId: BranchIdSchema,
	chartSchedule: z.optional(z.string().max(500)),
	encounterId: z.optional(z.string().min(1)),
	lastUseAt: z.optional(z.string().min(1)),
	patientId: requiredText("Patient"),
	score: z.number("Score must be a number").min(0),
	substance: z.optional(z.string().max(500)),
	substanceHistory: z.optional(z.string().max(4000)),
	tool: z.enum(["CIWA", "CoWS"]),
});
const CreateRelapsePlanSchema = z.object({
	branchId: BranchIdSchema,
	followUpDates: z.optional(z.array(z.string().min(1))),
	patientId: requiredText("Patient"),
	responses: requiredText("Planned responses"),
	supportContacts: z
		.array(requiredText("Support contact"))
		.min(1, "Add at least one support contact"),
	triggers: z.array(requiredText("Trigger")).min(1, "List at least one trigger"),
});
const UpdateRelapsePlanSchema = CreateRelapsePlanSchema.partial();
const CreateControlledPrescriptionSchema = z.object({
	branchId: BranchIdSchema,
	daysSupply: z.number().min(1, "Days supply must be at least 1"),
	encounterId: requiredText("Encounter"),
	lastRefillAt: z.optional(z.string().min(1)),
	maxDays: z.optional(z.number().min(1)),
	medicine: requiredText("Medicine"),
	override: z.optional(z.boolean()),
	overrideReason: z.optional(z.string().max(1000)),
	patientId: requiredText("Patient"),
	qty: z.number().min(1, "Quantity must be at least 1"),
});
const CreateSideEffectCheckSchema = z.object({
	branchId: BranchIdSchema,
	effects: z.array(z.string().max(300)),
	eps: z.optional(z.enum(["none", "mild", "moderate", "severe"])),
	metabolic: z.optional(z.enum(["none", "flagged"])),
	patientId: requiredText("Patient"),
	prescriptionId: requiredText("Prescription"),
	sedation: z.optional(z.enum(["none", "mild", "moderate", "severe"])),
	severity: z.enum(["none", "mild", "moderate", "severe"]),
	weightKg: z.optional(z.number().min(0)),
});
const CreateInvoluntaryHookSchema = z.object({
	authority: z.optional(z.string().max(500)),
	branchId: BranchIdSchema,
	encounterId: z.optional(z.string().min(1)),
	legalRef: requiredText("Legal reference"),
	patientId: requiredText("Patient"),
	reason: requiredText("Reason"),
	reviewDate: z.optional(z.string().min(1)),
});
const RecallListFiltersSchema = z.object({
	branchId: BranchIdSchema,
	limit: z.optional(z.number().min(1).max(200, "Limit cannot exceed 200")),
	minDaysOverdue: z.optional(z.number().min(0)),
	riskLevel: z.optional(z.enum(["Low", "Moderate", "High"])),
});
const CloseReadinessSchema = z.object({
	branchId: BranchIdSchema,
	encounterId: requiredText("Encounter"),
	patientId: requiredText("Patient"),
});
const PsychFiltersSchema = z.object({
	branchId: BranchIdSchema,
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	patientId: z.optional(z.string().min(1)),
});
export {
	BookCounsellingSchema,
	CloseReadinessSchema,
	CreateControlledPrescriptionSchema,
	CreateInvoluntaryHookSchema,
	CreatePsychAssessmentSchema,
	CreateRelapsePlanSchema,
	CreateRiskScreenSchema,
	CreateSafetyPlanSchema,
	CreateScaleResultSchema,
	CreateSeniorAlertSchema,
	CreateSideEffectCheckSchema,
	CreateWithdrawalChartSchema,
	PsychFiltersSchema,
	PsychScaleSchema,
	RecallListFiltersSchema,
	UpdatePsychAssessmentSchema,
	UpdateRelapsePlanSchema,
};
export type {
	CloseReadinessInput,
	ControlledPrescriptionInput as CreateControlledPrescriptionInput,
	CounsellingBookInput as BookCounsellingInput,
	InvoluntaryHookInput as CreateInvoluntaryHookInput,
	PsychAssessmentInput as CreatePsychAssessmentInput,
	PsychFiltersInput as PsychFilters,
	RecallListFiltersInput as RecallListFilters,
	RelapsePlanInput as CreateRelapsePlanInput,
	RiskScreenInput as CreateRiskScreenInput,
	SafetyPlanInput as CreateSafetyPlanInput,
	ScaleResultInput as CreateScaleResultInput,
	SeniorAlertInput as CreateSeniorAlertInput,
	SideEffectCheckInput as CreateSideEffectCheckInput,
	UpdatePsychAssessmentInput,
	UpdateRelapsePlanInput,
	WithdrawalChartInput as CreateWithdrawalChartInput,
};
type PsychAssessmentInput = z.infer<typeof CreatePsychAssessmentSchema>;
type UpdatePsychAssessmentInput = z.infer<typeof UpdatePsychAssessmentSchema>;
type ScaleResultInput = z.infer<typeof CreateScaleResultSchema>;
type RiskScreenInput = z.infer<typeof CreateRiskScreenSchema>;
type SafetyPlanInput = z.infer<typeof CreateSafetyPlanSchema>;
type SeniorAlertInput = z.infer<typeof CreateSeniorAlertSchema>;
type CounsellingBookInput = z.infer<typeof BookCounsellingSchema>;
type WithdrawalChartInput = z.infer<typeof CreateWithdrawalChartSchema>;
type RelapsePlanInput = z.infer<typeof CreateRelapsePlanSchema>;
type UpdateRelapsePlanInput = z.infer<typeof UpdateRelapsePlanSchema>;
type ControlledPrescriptionInput = z.infer<typeof CreateControlledPrescriptionSchema>;
type SideEffectCheckInput = z.infer<typeof CreateSideEffectCheckSchema>;
type InvoluntaryHookInput = z.infer<typeof CreateInvoluntaryHookSchema>;
type CloseReadinessInput = z.infer<typeof CloseReadinessSchema>;
type RecallListFiltersInput = z.infer<typeof RecallListFiltersSchema>;
type PsychFiltersInput = z.infer<typeof PsychFiltersSchema>;
