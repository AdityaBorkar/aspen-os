import { z } from "zod";

import { BranchIdSchema } from "#/schemas/utils";

const requiredText = (label: string) => z.string().min(1, `${label} is required`);
const CreateAyushCaseSheetSchema = z.object({
	agni: z.optional(z.string().max(500)),
	branchId: BranchIdSchema,
	complaints: requiredText("Complaints"),
	dosha: requiredText("Dosha"),
	encounterId: requiredText("Encounter"),
	history: z.optional(z.string().max(4000)),
	koshtha: z.optional(z.enum(["mrudu", "madhya", "krura"])),
	mala: z.optional(z.string().max(500)),
	nadi: requiredText("Nadi"),
	pathy: z.enum(["ayurveda", "yoga", "unani", "siddha", "homeopathy"]),
	patientId: requiredText("Patient"),
	planLines: z.optional(
		z.array(
			z.object({
				arm: z.enum(["shodhana", "shamana"]),
				detail: z.string().min(1).max(1000),
			}),
		),
	),
	prakriti: z.enum([
		"vata",
		"pitta",
		"kapha",
		"vata-pitta",
		"pitta-kapha",
		"vata-kapha",
		"tridoshic",
	]),
});
const UpdateAyushCaseSheetSchema = CreateAyushCaseSheetSchema.partial();
const CreateRepertorizationSchema = z.object({
	branchId: BranchIdSchema,
	caseId: requiredText("Case sheet"),
	dose: z.optional(z.string().max(500)),
	miasm: z.optional(z.enum(["psora", "sycosis", "syphilis", "tubercular", "mixed"])),
	patientId: requiredText("Patient"),
	potency: requiredText("Potency"),
	remedy: requiredText("Remedy"),
	rubrics: z.array(requiredText("Rubric")).min(1, "Add at least one rubric"),
});
const UpdateRepertorizationSchema = CreateRepertorizationSchema.partial();
const CreateFollowUpSchema = z.object({
	branchId: BranchIdSchema,
	caseId: requiredText("Case sheet"),
	improvement: z.enum(["worse", "same", "better", "resolved"]),
	notes: requiredText("Notes"),
	patientId: requiredText("Patient"),
	visitNo: z.number().min(1, "Visit number must be at least 1"),
});
const CreateAyushDiagnosisSchema = z.object({
	branchId: BranchIdSchema,
	caseId: requiredText("Case sheet"),
	encounterId: requiredText("Encounter"),
	label: z.optional(z.string().max(500)),
	namasteCode: requiredText("NAMASTE code"),
	patientId: requiredText("Patient"),
	tm2Code: requiredText("TM2 code"),
});
const VitalsSchema = z.object({
	bpDys: z.number().min(0),
	bpSys: z.number().min(0),
	pulse: z.number().min(0),
});
const BookNadiSchema = z.object({
	branchId: BranchIdSchema,
	caseId: z.optional(z.string().min(1)),
	date: requiredText("Date"),
	encounterId: z.optional(z.string().min(1)),
	facilityId: requiredText("Facility"),
	findings: z.optional(z.string().max(2000)),
	patientId: requiredText("Patient"),
	serviceId: requiredText("Service"),
	slot: requiredText("Slot"),
});
const CreateTherapyPackageSchema = z.object({
	branchId: BranchIdSchema,
	caseId: z.optional(z.string().min(1)),
	name: z.enum(["panchakarma", "abhyanga", "shirodhara", "nasya", "basti", "other"]),
	outcomeNote: z.optional(z.string().max(2000)),
	patientId: requiredText("Patient"),
	procedures: z.optional(z.array(z.string().min(1).max(200))),
	status: z.enum(["Active", "Paused", "Expired", "Completed"]),
	totalSittings: z.number().min(1, "Package needs at least 1 sitting"),
	validDays: z.optional(z.number().min(1)),
});
const UpdateTherapyPackageSchema = CreateTherapyPackageSchema.partial();
const ChargeLineSchema = z.object({
	amount: z.number().min(0, "Charge cannot be negative"),
	label: requiredText("Charge label"),
});
const ConsumableLineSchema = z.object({
	item: requiredText("Consumable"),
	qty: z.number().min(0, "Quantity cannot be negative"),
});
const CreateTherapySittingSchema = z.object({
	branchId: BranchIdSchema,
	chargeLines: z.optional(z.array(ChargeLineSchema)),
	consumables: z.optional(z.array(ConsumableLineSchema)),
	date: requiredText("Date"),
	equipmentId: z.optional(z.string().min(1)),
	notes: z.optional(z.string().max(2000)),
	packageId: requiredText("Therapy package"),
	patientId: requiredText("Patient"),
	postVitals: VitalsSchema,
	preVitals: VitalsSchema,
	roomId: z.optional(z.string().min(1)),
	status: z.enum(["Booked", "Attended", "Missed"]),
	therapistId: z.optional(z.string().min(1)),
});
const UpdateTherapySittingSchema = CreateTherapySittingSchema.partial();
const PauseExtendPackageSchema = z.object({
	action: z.enum(["pause", "resume", "extend", "complete"]),
	extendDays: z.optional(z.number().min(1)),
	outcomeNote: z.optional(z.string().max(2000)),
	packageId: requiredText("Therapy package"),
	reason: z.optional(z.string().max(1000)),
});
const CreateDietPlanSchema = z.object({
	branchId: BranchIdSchema,
	caseId: z.optional(z.string().min(1)),
	chart: requiredText("Diet chart"),
	language: z.optional(z.string().min(1)),
	pathyVariant: z.optional(z.enum(["ayurveda", "homeopathy", "allopathy", "dental"])),
	patientId: requiredText("Patient"),
	validFrom: requiredText("Valid from"),
	validTo: requiredText("Valid to"),
});
const UpdateDietPlanSchema = CreateDietPlanSchema.partial();
const CreateYogaBatchSchema = z.object({
	branchId: BranchIdSchema,
	capacity: z.number().min(1, "Capacity must be at least 1"),
	name: requiredText("Batch name"),
	schedule: requiredText("Schedule"),
});
const UpdateYogaBatchSchema = CreateYogaBatchSchema.partial();
const CreateYogaEnrollmentSchema = z.object({
	batchId: requiredText("Yoga batch"),
	branchId: BranchIdSchema,
	patientId: requiredText("Patient"),
});
const YogaAttendanceSchema = z.object({
	attended: z.boolean(),
	batchId: requiredText("Yoga batch"),
	branchId: BranchIdSchema,
	date: requiredText("Date"),
	patientId: requiredText("Patient"),
});
const AyushPrescriptionSchema = z.object({
	anupana: z.optional(z.string().max(500)),
	branchId: BranchIdSchema,
	caseId: z.optional(z.string().min(1)),
	encounterId: requiredText("Encounter"),
	items: z
		.array(
			z.object({
				dose: requiredText("Dose"),
				drug: requiredText("Drug"),
				kind: z.enum(["classical", "proprietary"]),
			}),
		)
		.min(1, "Add at least one medicine"),
	patientId: requiredText("Patient"),
});
const FollowUpGridSaveSchema = z.object({
	branchId: BranchIdSchema,
	caseId: requiredText("Case sheet"),
	improvement: z.enum(["worse", "same", "better", "resolved"]),
	notes: requiredText("Notes"),
	patientId: requiredText("Patient"),
	visitNo: z.number().min(1, "Visit number must be at least 1"),
});
const FollowUpGridListSchema = z.object({
	branchId: BranchIdSchema,
	caseId: requiredText("Case sheet"),
});
const PackageOutcomeSchema = z.object({
	branchId: BranchIdSchema,
	outcomeNote: requiredText("Outcome note"),
	packageId: requiredText("Therapy package"),
});
const AyushFiltersSchema = z.object({
	branchId: BranchIdSchema,
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	patientId: z.optional(z.string().min(1)),
});
export {
	AyushFiltersSchema,
	AyushPrescriptionSchema,
	BookNadiSchema,
	CreateAyushCaseSheetSchema,
	CreateAyushDiagnosisSchema,
	CreateDietPlanSchema,
	CreateFollowUpSchema,
	CreateRepertorizationSchema,
	CreateTherapyPackageSchema,
	CreateTherapySittingSchema,
	FollowUpGridListSchema,
	FollowUpGridSaveSchema,
	CreateYogaBatchSchema,
	CreateYogaEnrollmentSchema,
	PackageOutcomeSchema,
	PauseExtendPackageSchema,
	YogaAttendanceSchema,
	UpdateAyushCaseSheetSchema,
	UpdateDietPlanSchema,
	UpdateRepertorizationSchema,
	UpdateTherapyPackageSchema,
	UpdateTherapySittingSchema,
	UpdateYogaBatchSchema,
	VitalsSchema,
};
export type {
	AyushCaseSheetInput as CreateAyushCaseSheetInput,
	AyushPrescriptionInput as CreateAyushPrescriptionInput,
	BookNadiInput,
	AyushDiagnosisInput as CreateAyushDiagnosisInput,
	AyushFiltersInput as AyushFilters,
	DietPlanInput as CreateDietPlanInput,
	FollowUpInput as CreateFollowUpInput,
	PauseExtendPackageInput,
	FollowUpGridListInput,
	FollowUpGridSaveInput,
	PackageOutcomeInput,
	RepertorizationInput as CreateRepertorizationInput,
	TherapyPackageInput as CreateTherapyPackageInput,
	TherapySittingInput as CreateTherapySittingInput,
	UpdateAyushCaseSheetInput,
	UpdateDietPlanInput,
	UpdateRepertorizationInput,
	UpdateTherapyPackageInput,
	UpdateTherapySittingInput,
	UpdateYogaBatchInput,
	YogaAttendanceInput,
	YogaBatchInput as CreateYogaBatchInput,
	YogaEnrollmentInput as CreateYogaEnrollmentInput,
};
type AyushCaseSheetInput = z.infer<typeof CreateAyushCaseSheetSchema>;
type UpdateAyushCaseSheetInput = z.infer<typeof UpdateAyushCaseSheetSchema>;
type RepertorizationInput = z.infer<typeof CreateRepertorizationSchema>;
type UpdateRepertorizationInput = z.infer<typeof UpdateRepertorizationSchema>;
type FollowUpInput = z.infer<typeof CreateFollowUpSchema>;
type AyushDiagnosisInput = z.infer<typeof CreateAyushDiagnosisSchema>;
type TherapyPackageInput = z.infer<typeof CreateTherapyPackageSchema>;
type UpdateTherapyPackageInput = z.infer<typeof UpdateTherapyPackageSchema>;
type TherapySittingInput = z.infer<typeof CreateTherapySittingSchema>;
type UpdateTherapySittingInput = z.infer<typeof UpdateTherapySittingSchema>;
type PauseExtendPackageInput = z.infer<typeof PauseExtendPackageSchema>;
type DietPlanInput = z.infer<typeof CreateDietPlanSchema>;
type UpdateDietPlanInput = z.infer<typeof UpdateDietPlanSchema>;
type YogaBatchInput = z.infer<typeof CreateYogaBatchSchema>;
type UpdateYogaBatchInput = z.infer<typeof UpdateYogaBatchSchema>;
type YogaEnrollmentInput = z.infer<typeof CreateYogaEnrollmentSchema>;
type AyushFiltersInput = z.infer<typeof AyushFiltersSchema>;
type BookNadiInput = z.infer<typeof BookNadiSchema>;
type AyushPrescriptionInput = z.infer<typeof AyushPrescriptionSchema>;
type FollowUpGridSaveInput = z.infer<typeof FollowUpGridSaveSchema>;
type FollowUpGridListInput = z.infer<typeof FollowUpGridListSchema>;
type PackageOutcomeInput = z.infer<typeof PackageOutcomeSchema>;
type YogaAttendanceInput = z.infer<typeof YogaAttendanceSchema>;
