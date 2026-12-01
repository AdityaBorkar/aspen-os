import { z } from "zod";

import { BranchIdSchema } from "#/schemas/utils";

const requiredText = (label: string) => z.string().min(1, `${label} is required`);
const CreateRehabEpisodeSchema = z.object({
	branchId: BranchIdSchema,
	condition: requiredText("Condition"),
	discipline: z.enum(["occupational", "physio", "speech"]),
	encounterId: z.optional(z.string().min(1)),
	patientId: requiredText("Patient"),
	status: z.enum(["Active", "Discharged"]),
});
const UpdateRehabEpisodeSchema = CreateRehabEpisodeSchema.partial();
const RehabAssessmentToolSchema = z.enum([
	"MMT",
	"ROM",
	"Berg",
	"Barthel",
	"FIM",
	"VAS",
	"gait",
	"GUSS",
	"FOIS",
]);
const CreateRehabAssessmentSchema = z.object({
	branchId: BranchIdSchema,
	details: z.optional(z.string().max(4000)),
	episodeId: requiredText("Episode"),
	items: z.optional(
		z.array(
			z.object({
				label: requiredText("Item"),
				score: z.number("Item score must be a number").min(0),
			}),
		),
	),
	maxScore: z.optional(z.number().min(0)),
	mmtGrade: z.optional(z.string().min(1)),
	patientId: requiredText("Patient"),
	romDegrees: z.optional(z.number().min(0).max(360)),
	romType: z.optional(z.enum(["active", "passive"])),
	score: z.number("Score must be a number"),
	status: z.enum(["Draft", "Final"]),
	tool: RehabAssessmentToolSchema,
});
const CreateRehabGoalPlanSchema = z.object({
	branchId: BranchIdSchema,
	episodeId: requiredText("Episode"),
	goals: z
		.array(
			z.object({
				goal: requiredText("Goal"),
				linkedScale: z.optional(RehabAssessmentToolSchema),
				measure: z.optional(z.string().max(500)),
				status: z.enum(["open", "met", "abandoned"]),
				targetDate: z.optional(z.string().min(1)),
				term: z.optional(z.enum(["LT", "ST"])),
			}),
		)
		.min(1, "Set at least one goal"),
	patientId: requiredText("Patient"),
});
const CreateRehabPackageSchema = z.object({
	branchId: BranchIdSchema,
	episodeId: requiredText("Episode"),
	frequency: requiredText("Frequency"),
	modalities: z.optional(z.array(z.string().min(1))),
	patientId: requiredText("Patient"),
	price: z.optional(z.number().min(0)),
	totalSessions: z.number().min(1, "Package needs at least 1 session"),
	validityDays: z.optional(z.number().min(1)),
});
const RehabSittingStatusSchema = z.enum([
	"Booked",
	"CheckedIn",
	"InProgress",
	"Completed",
	"Cancelled",
	"NoShow",
]);
const BookRehabSittingSchema = z.object({
	branchId: BranchIdSchema,
	date: requiredText("Date"),
	episodeId: requiredText("Episode"),
	equipmentId: z.optional(z.string().min(1)),
	packageId: z.optional(z.string().min(1)),
	patientId: requiredText("Patient"),
	slot: z.optional(z.string().min(1)),
	therapistId: z.optional(z.string().min(1)),
});
const RehabConsumableSchema = z.object({
	item: requiredText("Consumable"),
	qty: z.number().min(1),
});
const RecordRehabSittingSchema = z.object({
	consumables: z.optional(z.array(RehabConsumableSchema)),
	dosage: z.optional(z.string().max(500)),
	durationMins: z.optional(z.number().min(1)),
	equipmentId: z.optional(z.string().min(1)),
	exercises: z.optional(
		z.array(
			z.object({
				name: requiredText("Exercise"),
				reps: z.optional(z.number().min(0)),
				sets: z.optional(z.number().min(0)),
			}),
		),
	),
	modality: z.optional(z.string().min(1)),
	notes: z.optional(z.string().max(2000)),
	postVitals: z.object({
		bpDys: z.number().min(0),
		bpSys: z.number().min(0),
		pulse: z.number().min(0),
	}),
	preVitals: z.object({
		bpDys: z.number().min(0),
		bpSys: z.number().min(0),
		pulse: z.number().min(0),
	}),
	sittingId: requiredText("Sitting"),
	status: RehabSittingStatusSchema,
	therapistId: z.optional(z.string().min(1)),
});
const CreateExercisePrescriptionSchema = z.object({
	branchId: BranchIdSchema,
	episodeId: requiredText("Episode"),
	exercises: z
		.array(
			z.object({
				frequency: z.optional(z.string().max(200)),
				holdSecs: z.optional(z.number().min(0)),
				mediaUrl: z.optional(z.string().max(2000)),
				name: requiredText("Exercise"),
				notes: z.optional(z.string().max(500)),
				precautions: z.optional(z.string().max(1000)),
				reps: z.optional(z.number().min(0)),
				sets: z.optional(z.number().min(0)),
			}),
		)
		.min(1, "Prescribe at least one exercise"),
	patientId: requiredText("Patient"),
});
const CreateOutcomeScoreSchema = z.object({
	branchId: BranchIdSchema,
	episodeId: requiredText("Episode"),
	patientId: requiredText("Patient"),
	score: z.number("Score must be a number"),
	tool: RehabAssessmentToolSchema,
});
const CreateDischargeSummarySchema = z.object({
	branchId: BranchIdSchema,
	episodeId: requiredText("Episode"),
	homePlan: z.optional(z.string().max(4000)),
	outcome: z.enum(["recovered", "improved", "same", "referred", "dropped"]),
	patientId: requiredText("Patient"),
	summary: requiredText("Summary"),
});
const ProgressChartSchema = z.object({
	branchId: BranchIdSchema,
	episodeId: requiredText("Episode"),
	tool: z.optional(RehabAssessmentToolSchema),
});
const ShareExerciseSheetSchema = z.object({
	branchId: BranchIdSchema,
	channel: z.enum(["print", "whatsapp"]),
	sheetId: requiredText("Sheet"),
	to: z.optional(z.string().max(50)),
});
const RehabFiltersSchema = z.object({
	branchId: BranchIdSchema,
	episodeId: z.optional(z.string().min(1)),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	patientId: z.optional(z.string().min(1)),
});
export {
	BookRehabSittingSchema,
	CreateDischargeSummarySchema,
	CreateExercisePrescriptionSchema,
	CreateOutcomeScoreSchema,
	CreateRehabAssessmentSchema,
	CreateRehabEpisodeSchema,
	CreateRehabGoalPlanSchema,
	CreateRehabPackageSchema,
	ProgressChartSchema,
	RecordRehabSittingSchema,
	RehabAssessmentToolSchema,
	RehabConsumableSchema,
	RehabFiltersSchema,
	RehabSittingStatusSchema,
	ShareExerciseSheetSchema,
	UpdateRehabEpisodeSchema,
};
export type {
	DischargeSummaryInput as CreateDischargeSummaryInput,
	ExercisePrescriptionInput as CreateExercisePrescriptionInput,
	OutcomeScoreInput as CreateOutcomeScoreInput,
	RehabAssessmentInput as CreateRehabAssessmentInput,
	RehabEpisodeInput as CreateRehabEpisodeInput,
	RehabFiltersInput as RehabFilters,
	RehabGoalPlanInput as CreateRehabGoalPlanInput,
	RehabPackageInput as CreateRehabPackageInput,
	RehabSittingBookInput as BookRehabSittingInput,
	RehabSittingRecordInput as RecordRehabSittingInput,
	ShareExerciseSheetInput,
	ProgressChartInput as ProgressChartFilters,
	UpdateRehabEpisodeInput,
};
type RehabEpisodeInput = z.infer<typeof CreateRehabEpisodeSchema>;
type UpdateRehabEpisodeInput = z.infer<typeof UpdateRehabEpisodeSchema>;
type RehabAssessmentInput = z.infer<typeof CreateRehabAssessmentSchema>;
type RehabGoalPlanInput = z.infer<typeof CreateRehabGoalPlanSchema>;
type RehabPackageInput = z.infer<typeof CreateRehabPackageSchema>;
type RehabSittingBookInput = z.infer<typeof BookRehabSittingSchema>;
type RehabSittingRecordInput = z.infer<typeof RecordRehabSittingSchema>;
type ExercisePrescriptionInput = z.infer<typeof CreateExercisePrescriptionSchema>;
type OutcomeScoreInput = z.infer<typeof CreateOutcomeScoreSchema>;
type DischargeSummaryInput = z.infer<typeof CreateDischargeSummarySchema>;
type RehabFiltersInput = z.infer<typeof RehabFiltersSchema>;
type ProgressChartInput = z.infer<typeof ProgressChartSchema>;
type ShareExerciseSheetInput = z.infer<typeof ShareExerciseSheetSchema>;
