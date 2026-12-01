import { z } from "zod";

import { BranchIdSchema } from "#/schemas/utils";

const requiredText = (label: string) => z.string().min(1, `${label} is required`);
const nonNegative = (label: string) =>
	z.number(`${label} must be a number`).min(0, `${label} cannot be negative`);
const percent = (label: string) =>
	z
		.number(`${label} must be a number`)
		.min(0, `${label} cannot be negative`)
		.max(100, `${label} cannot exceed 100`);
/** FDI notation: 11-18, 21-28, 31-38, 41-48 permanent + 51-55, 61-65, 71-75, 81-85 deciduous. */
const FdiToothSchema = z
	.string()
	.regex(
		/^(?<tooth>1[1-8]|2[1-8]|3[1-8]|4[1-8]|5[1-5]|6[1-5]|7[1-5]|8[1-5])$/,
		"Must be a valid FDI tooth number",
	);
const ToothConditionSchema = z.enum([
	"healthy",
	"caries",
	"fracture",
	"missing",
	"filling",
	"crown",
	"implant",
	"root-canal",
	"perio",
	"abscess",
	"other",
]);
const ToothSurfaceSchema = z.enum(["mesial", "distal", "buccal", "lingual", "occlusal", "incisal"]);
const CreateDentalChartSchema = z.object({
	branchId: BranchIdSchema,
	encounterId: requiredText("Encounter"),
	entries: z
		.array(
			z.object({
				condition: ToothConditionSchema,
				notes: z.optional(z.string().max(500)),
				surface: z.optional(ToothSurfaceSchema),
				tooth: FdiToothSchema,
			}),
		)
		.min(1, "Chart at least one tooth"),
	patientId: requiredText("Patient"),
});
const UpdateDentalChartSchema = CreateDentalChartSchema.partial();
const PlanStageSchema = z.enum(["Planned", "Scheduled", "InChair", "Done"]);
const CreateTreatmentPlanSchema = z.object({
	branchId: BranchIdSchema,
	encounterId: requiredText("Encounter"),
	patientId: requiredText("Patient"),
	stages: z
		.array(
			z.object({
				price: nonNegative("Price"),
				procedure: requiredText("Procedure"),
				stage: PlanStageSchema,
				tooth: z.optional(FdiToothSchema),
			}),
		)
		.min(1, "Plan at least one stage"),
	status: z.enum(["Draft", "Approved", "InProgress", "Completed"]),
});
const UpdateTreatmentPlanSchema = CreateTreatmentPlanSchema.partial();
const CreateQuoteSchema = z.object({
	branchId: BranchIdSchema,
	discountPct: z.optional(percent("Discount")),
	gstPct: z.optional(percent("GST")),
	patientId: requiredText("Patient"),
	planId: requiredText("Treatment plan"),
	validDays: z.optional(z.number().min(1, "Quote validity must be at least 1 day")),
	validTill: z.optional(z.string().min(1)),
});
const UpdateQuoteSchema = CreateQuoteSchema.partial();
const CreateChairSlotSchema = z.object({
	branchId: BranchIdSchema,
	bufferMin: z.optional(z.number().min(0, "Buffer cannot be negative")),
	chairId: requiredText("Chair"),
	date: requiredText("Date"),
	durationMin: z.optional(z.number().min(1, "Duration must be at least 1 minute")),
	encounterId: requiredText("Encounter"),
	patientId: requiredText("Patient"),
	slot: requiredText("Slot"),
});
const UpdateChairSlotSchema = CreateChairSlotSchema.partial();
const CreateLabJobSchema = z.object({
	branchId: BranchIdSchema,
	dueDate: z.optional(z.string().min(1)),
	encounterId: z.optional(z.string().min(1)),
	kind: z.enum(["crown", "bridge", "denture", "implant", "aligner", "other"]),
	labName: requiredText("Lab"),
	metal: z.optional(z.string().max(200)),
	patientId: requiredText("Patient"),
	planId: z.optional(z.string().min(1)),
	qcNote: z.optional(z.string().max(1000)),
	shade: z.optional(z.string().max(100)),
	status: z.enum(["Raised", "InLab", "Trial", "Delivered", "Remake"]),
	tooth: z.optional(FdiToothSchema),
});
const UpdateLabJobSchema = CreateLabJobSchema.partial();
const TrackLabJobSchema = z.object({
	labJobId: requiredText("Lab job"),
	note: z.optional(z.string().max(1000)),
	status: z.enum(["Raised", "InLab", "Trial", "Delivered", "Remake"]),
});
const ClosePlanStageSchema = z.object({
	completed: z.optional(z.boolean()),
	nextAppointment: z.optional(z.string().min(1)),
	note: z.optional(z.string().max(2000)),
	planId: requiredText("Treatment plan"),
	stageIndex: z.number("Stage index must be a number").min(0, "Stage index cannot be negative"),
	to: PlanStageSchema,
});
const RescheduleStageSchema = z.object({
	newDate: requiredText("New date"),
	newSlot: z.optional(z.string().min(1)),
	planId: requiredText("Treatment plan"),
	reason: z.optional(z.string().max(1000)),
	stageIndex: z.number("Stage index must be a number").min(0, "Stage index cannot be negative"),
});
const ImplantMilestoneSchema = z.object({
	healingNote: z.optional(z.string().max(2000)),
	milestone: z.enum(["placement", "healing", "loading"]),
	planId: requiredText("Treatment plan"),
	stageIndex: z.number("Stage index must be a number").min(0, "Stage index cannot be negative"),
});
const DentalPackageSchema = z.object({
	branchId: BranchIdSchema,
	name: requiredText("Package name"),
	patientId: requiredText("Patient"),
	planId: requiredText("Treatment plan"),
	price: nonNegative("Price"),
});
const PendingJobsFiltersSchema = z.object({
	branchId: BranchIdSchema,
	patientId: z.optional(z.string().min(1)),
	planId: z.optional(z.string().min(1)),
	status: z.optional(z.enum(["Raised", "InLab", "Trial", "Delivered", "Remake"])),
});
const DentalFiltersSchema = z.object({
	branchId: BranchIdSchema,
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	patientId: z.optional(z.string().min(1)),
	planId: z.optional(z.string().min(1)),
});
export {
	ClosePlanStageSchema,
	DentalPackageSchema,
	ImplantMilestoneSchema,
	CreateChairSlotSchema,
	CreateDentalChartSchema,
	CreateLabJobSchema,
	CreateQuoteSchema,
	CreateTreatmentPlanSchema,
	DentalFiltersSchema,
	FdiToothSchema,
	PendingJobsFiltersSchema,
	PlanStageSchema,
	RescheduleStageSchema,
	ToothSurfaceSchema,
	ToothConditionSchema,
	TrackLabJobSchema,
	UpdateChairSlotSchema,
	UpdateDentalChartSchema,
	UpdateLabJobSchema,
	UpdateQuoteSchema,
	UpdateTreatmentPlanSchema,
};
export type {
	ChairSlotInput as CreateChairSlotInput,
	ClosePlanStageInput,
	DentalChartInput as CreateDentalChartInput,
	DentalFiltersInput as DentalFilters,
	DentalPackageInput as CreateDentalPackageInput,
	ImplantMilestoneInput,
	PendingJobsFiltersInput as PendingJobsFilters,
	LabJobInput as CreateLabJobInput,
	QuoteInput as CreateQuoteInput,
	RescheduleStageInput,
	TrackLabJobInput,
	TreatmentPlanInput as CreateTreatmentPlanInput,
	UpdateChairSlotInput,
	UpdateDentalChartInput,
	UpdateLabJobInput,
	UpdateQuoteInput,
	UpdateTreatmentPlanInput,
};
type DentalChartInput = z.infer<typeof CreateDentalChartSchema>;
type UpdateDentalChartInput = z.infer<typeof UpdateDentalChartSchema>;
type TreatmentPlanInput = z.infer<typeof CreateTreatmentPlanSchema>;
type UpdateTreatmentPlanInput = z.infer<typeof UpdateTreatmentPlanSchema>;
type QuoteInput = z.infer<typeof CreateQuoteSchema>;
type UpdateQuoteInput = z.infer<typeof UpdateQuoteSchema>;
type ChairSlotInput = z.infer<typeof CreateChairSlotSchema>;
type UpdateChairSlotInput = z.infer<typeof UpdateChairSlotSchema>;
type LabJobInput = z.infer<typeof CreateLabJobSchema>;
type UpdateLabJobInput = z.infer<typeof UpdateLabJobSchema>;
type TrackLabJobInput = z.infer<typeof TrackLabJobSchema>;
type ClosePlanStageInput = z.infer<typeof ClosePlanStageSchema>;
type RescheduleStageInput = z.infer<typeof RescheduleStageSchema>;
type ImplantMilestoneInput = z.infer<typeof ImplantMilestoneSchema>;
type DentalPackageInput = z.infer<typeof DentalPackageSchema>;
type PendingJobsFiltersInput = z.infer<typeof PendingJobsFiltersSchema>;
type DentalFiltersInput = z.infer<typeof DentalFiltersSchema>;
