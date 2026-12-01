import { z } from "zod";

import { ResidentStatusSchema } from "#/schemas/enums";
import { BranchIdSchema, DateStringSchema, PaginationSchema } from "#/schemas/utils";

const Id = z.string().min(1, "ID is required");
const CreateResidentSchema = z.object({
	address: z.optional(z.string()),
	advance: z.number().min(0, "Advance cannot be negative"),
	age: z.number().min(0).max(130),
	branchId: BranchIdSchema,
	history: z.optional(z.string()),
	idNumber: z.optional(z.string()),
	name: z.string().min(1, "Name is required"),
	nokName: z.string().min(1, "Next-of-kin name is required"),
	nokPhone: z.string().min(1, "Next-of-kin phone is required"),
	payerName: z.optional(z.string()),
	payerPhone: z.optional(z.string()),
	phone: z.string().min(1, "Phone is required"),
	roomType: z.optional(z.string()),
	sex: z.enum(["female", "male", "other"]),
	stayType: z.optional(z.enum(["long-stay", "short-stay"])),
});
const UpdateResidentSchema = z.object({
	address: z.optional(z.string()),
	phone: z.optional(z.string()),
	residentId: Id,
	roomType: z.optional(z.string()),
	status: z.optional(ResidentStatusSchema),
});
const ResidentFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	status: z.optional(ResidentStatusSchema),
});
const AllocateBedSchema = z.object({
	bedId: Id,
	branchId: BranchIdSchema,
	note: z.optional(z.string()),
	residentId: Id,
});
const UpdateBedAssignmentSchema = z.object({
	assignmentId: Id,
	note: z.optional(z.string()),
});
const BedAssignmentFiltersSchema = z.object({
	...PaginationSchema.shape,
	bedId: z.optional(z.string()),
	branchId: BranchIdSchema,
	residentId: z.optional(z.string()),
});
const CreateGeriatricScoreSchema = z.object({
	assessedBy: Id,
	branchId: BranchIdSchema,
	kind: z.enum(["ADL", "Braden", "IADL", "MMSE", "MNA", "Morse"]),
	note: z.optional(z.string()),
	residentId: Id,
	score: z.number(),
});
const GeriatricScoreFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	kind: z.optional(z.string()),
	residentId: z.optional(z.string()),
});
const CreatePolypharmacyReviewSchema = z.object({
	action: z.enum(["continue", "deprescribe", "dose-change", "substitute"]),
	branchId: BranchIdSchema,
	meds: z.array(
		z.object({
			dose: z.string(),
			frequency: z.string(),
			name: z.string().min(1),
		}),
	),
	note: z.optional(z.string()),
	residentId: Id,
	reviewedBy: Id,
});
const PolypharmacyReviewFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	residentId: z.optional(z.string()),
});
const CreateDailyLogSchema = z.object({
	activity: z.optional(z.string()),
	appetite: z.optional(z.string()),
	bpDys: z.optional(z.number().min(0)),
	bpSys: z.optional(z.number().min(0)),
	branchId: BranchIdSchema,
	diet: z.optional(z.string()),
	medsGiven: z.optional(z.string()),
	mood: z.optional(z.string()),
	note: z.string().min(1, "Note is required"),
	physio: z.optional(z.string()),
	residentId: Id,
	spo2: z.optional(z.number().min(0).max(100)),
	sugarMgDl: z.optional(z.number().min(0)),
	tempC: z.optional(z.number().min(0)),
});
const UpdateDailyLogSchema = z.object({
	logId: Id,
	note: z.optional(z.string().min(1)),
	status: z.optional(z.enum(["complete", "open"])),
});
const DailyLogFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	residentId: z.optional(z.string()),
});
const CreateRoundSchema = z.object({
	branchId: BranchIdSchema,
	doneBy: Id,
	findings: z.string().min(1, "Findings are required"),
	nursingTasks: z.optional(z.array(z.string().min(1))),
	plan: z.optional(z.string()),
	referralNote: z.optional(z.string()),
	residentId: Id,
});
const RoundFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	residentId: z.optional(z.string()),
});
const CreateVisitLogSchema = z.object({
	branchId: BranchIdSchema,
	purpose: z.string().min(1, "Purpose is required"),
	relation: z.optional(z.string()),
	residentId: Id,
	timeIn: z.optional(z.string()),
	timeOut: z.optional(z.string()),
	visitor: z.string().min(1, "Visitor name is required"),
});
const VisitLogFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	residentId: z.optional(z.string()),
});
const CreateStayChargeSchema = z.object({
	amount: z.number().min(0),
	branchId: BranchIdSchema,
	chargeDate: DateStringSchema,
	kind: z
		.optional(z.enum(["care", "consumable", "credit-note", "debit-note", "meal", "stay"]))
		.default("stay"),
	reason: z.optional(z.string()),
	residentId: Id,
});
const StayChargeFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	residentId: z.optional(z.string()),
});
const CompileStayBillSchema = z.object({
	branchId: BranchIdSchema,
	residentId: Id,
	uptoDate: z.optional(z.string()),
});
const ResidentIdSchema = z.object({
	branchId: BranchIdSchema,
	id: Id,
});
const CreateFeedbackSchema = z.object({
	actionTaken: z.optional(z.string()),
	branchId: BranchIdSchema,
	category: z.enum(["family", "resident", "staff"]),
	message: z.string().min(1, "Feedback is required"),
	residentId: z.optional(z.string()),
	submittedBy: Id,
});
const RaiseAlertSchema = z.object({
	branchId: BranchIdSchema,
	kind: z.enum(["chest-pain", "fall", "missed-dose", "missed-meal", "ulcer", "other"]),
	note: z.string().min(1, "Alert note is required"),
	residentId: Id,
});
const FamilySummarySendSchema = z.object({
	branchId: BranchIdSchema,
	channel: z.optional(z.enum(["sms", "whatsapp"])).default("whatsapp"),
	id: Id,
	to: z.string().min(1, "Recipient is required"),
});
const ResidentListSchema = z.object({
	branchId: BranchIdSchema,
	limit: z.optional(z.number().min(1).max(500)),
});
type CreateResidentInput = z.infer<typeof CreateResidentSchema>;
type UpdateResidentInput = z.infer<typeof UpdateResidentSchema>;
type ResidentFilters = z.infer<typeof ResidentFiltersSchema>;
type AllocateBedInput = z.infer<typeof AllocateBedSchema>;
type UpdateBedAssignmentInput = z.infer<typeof UpdateBedAssignmentSchema>;
type BedAssignmentFilters = z.infer<typeof BedAssignmentFiltersSchema>;
type CreateGeriatricScoreInput = z.infer<typeof CreateGeriatricScoreSchema>;
type GeriatricScoreFilters = z.infer<typeof GeriatricScoreFiltersSchema>;
type CreatePolypharmacyReviewInput = z.infer<typeof CreatePolypharmacyReviewSchema>;
type PolypharmacyReviewFilters = z.infer<typeof PolypharmacyReviewFiltersSchema>;
type CreateDailyLogInput = z.infer<typeof CreateDailyLogSchema>;
type UpdateDailyLogInput = z.infer<typeof UpdateDailyLogSchema>;
type DailyLogFilters = z.infer<typeof DailyLogFiltersSchema>;
type CreateRoundInput = z.infer<typeof CreateRoundSchema>;
type RoundFilters = z.infer<typeof RoundFiltersSchema>;
type CreateVisitLogInput = z.infer<typeof CreateVisitLogSchema>;
type VisitLogFilters = z.infer<typeof VisitLogFiltersSchema>;
type CreateStayChargeInput = z.infer<typeof CreateStayChargeSchema>;
type CreateFeedbackInput = z.infer<typeof CreateFeedbackSchema>;
type RaiseAlertInput = z.infer<typeof RaiseAlertSchema>;
type FamilySummarySendInput = z.infer<typeof FamilySummarySendSchema>;
type StayChargeFilters = z.infer<typeof StayChargeFiltersSchema>;
type CompileStayBillInput = z.infer<typeof CompileStayBillSchema>;
type ResidentIdInput = z.infer<typeof ResidentIdSchema>;
type ResidentListInput = z.infer<typeof ResidentListSchema>;
export {
	AllocateBedSchema,
	BedAssignmentFiltersSchema,
	CompileStayBillSchema,
	CreateDailyLogSchema,
	CreateFeedbackSchema,
	CreateGeriatricScoreSchema,
	CreatePolypharmacyReviewSchema,
	CreateResidentSchema,
	CreateRoundSchema,
	CreateStayChargeSchema,
	CreateVisitLogSchema,
	DailyLogFiltersSchema,
	FamilySummarySendSchema,
	GeriatricScoreFiltersSchema,
	PolypharmacyReviewFiltersSchema,
	RaiseAlertSchema,
	ResidentFiltersSchema,
	ResidentIdSchema,
	ResidentListSchema,
	RoundFiltersSchema,
	StayChargeFiltersSchema,
	UpdateBedAssignmentSchema,
	UpdateDailyLogSchema,
	UpdateResidentSchema,
	VisitLogFiltersSchema,
};
export type {
	AllocateBedInput,
	BedAssignmentFilters,
	CompileStayBillInput,
	CreateDailyLogInput,
	CreateFeedbackInput,
	CreateGeriatricScoreInput,
	CreatePolypharmacyReviewInput,
	CreateResidentInput,
	CreateRoundInput,
	CreateStayChargeInput,
	CreateVisitLogInput,
	DailyLogFilters,
	FamilySummarySendInput,
	GeriatricScoreFilters,
	PolypharmacyReviewFilters,
	RaiseAlertInput,
	ResidentFilters,
	ResidentIdInput,
	ResidentListInput,
	RoundFilters,
	StayChargeFilters,
	UpdateBedAssignmentInput,
	UpdateDailyLogInput,
	UpdateResidentInput,
	VisitLogFilters,
};
