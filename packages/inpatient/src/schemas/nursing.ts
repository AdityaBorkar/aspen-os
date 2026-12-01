import { z } from "zod";

import {
	DrugAdminStatusSchema,
	ObservationProfileHintSchema,
	TaskStatusSchema,
} from "#/schemas/enums";
import { BranchIdSchema, PaginationSchema } from "#/schemas/utils";

const Id = z.string().min(1, "ID is required");
const CreateNursingTaskSchema = z.object({
	branchId: BranchIdSchema,
	dueAt: z.optional(z.string()),
	encounterId: z.optional(z.string()),
	kind: z.optional(z.string()).default("general"),
	orderId: z.optional(z.string()),
	patientId: Id,
	title: z.string().min(1, "Title is required"),
});
const UpdateNursingTaskSchema = z.object({
	status: TaskStatusSchema,
	taskId: Id,
});
const NursingTaskFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	patientId: z.optional(z.string()),
	status: z.optional(TaskStatusSchema),
});
const TasksFromOrdersSchema = z.object({
	branchId: BranchIdSchema,
	encounterId: z.optional(z.string()),
	patientId: z.optional(z.string()),
});
const CreateNursingNoteSchema = z.object({
	branchId: BranchIdSchema,
	encounterId: z.optional(z.string()),
	note: z.string().min(1, "Note is required"),
	patientId: Id,
	recordedBy: z.optional(z.string()),
});
const NursingNoteFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	patientId: z.optional(z.string()),
});
const RecordVitalsSchema = z.object({
	bpDia: z.optional(z.number()),
	bpSys: z.optional(z.number()),
	branchId: BranchIdSchema,
	encounterId: z.optional(z.string()),
	note: z.optional(z.string()),
	patientId: Id,
	// Canonical profile hint (HEALTHCARE-SPEC §6): accepted for
	// forward-compatibility and echoed to payload.fhir; the workflow fixes
	// profile/source to bedside for the observation rows.
	profile: z.optional(ObservationProfileHintSchema),
	pulse: z.optional(z.number()),
	rr: z.optional(z.number()),
	spo2: z.optional(z.number()),
	temp: z.optional(z.number()),
});
const VitalsFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	patientId: z.optional(z.string()),
});
const RecordIoSchema = z.object({
	branchId: BranchIdSchema,
	intakeMl: z.optional(z.number().min(0)),
	note: z.optional(z.string()),
	outputMl: z.optional(z.number().min(0)),
	patientId: Id,
});
const IoFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	patientId: z.optional(z.string()),
});
const RecordPainSchema = z.object({
	branchId: BranchIdSchema,
	note: z.optional(z.string()),
	patientId: Id,
	phase: z.enum(["post", "pre"]),
	score: z.number().min(0).max(10),
});
const PainFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	patientId: z.optional(z.string()),
});
const RecordRiskScreenSchema = z.object({
	branchId: BranchIdSchema,
	kind: z.enum(["Braden", "MNA", "Morse"]),
	patientId: Id,
	score: z.number(),
	screenedBy: Id,
});
const RiskScreenFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	patientId: z.optional(z.string()),
});
const AdministerDrugSchema = z.object({
	allergies: z.optional(z.array(z.string())),
	batchId: z.optional(z.string().min(1)),
	branchId: BranchIdSchema,
	doctorOverrideId: z.optional(z.string()),
	dose: z.string().min(1, "Dose is required"),
	drug: z.string().min(1, "Drug name is required"),
	note: z.optional(z.string()),
	orderId: z.optional(z.string()),
	outcome: z.enum(["Given", "Held", "Missed", "Refused"]),
	patientId: Id,
	route: z.optional(z.string().max(50)),
	witness: z.optional(z.string()),
});
const DrugAdminFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	outcome: z.optional(DrugAdminStatusSchema),
	patientId: z.optional(z.string()),
});
const NursingConsumableSchema = z.object({
	item: z.string().min(1),
	qty: z.number().min(1),
});
const RecordSittingSchema = z.object({
	branchId: BranchIdSchema,
	// Deprecated by D5: no gate or column write reads this. Optional so older
	// callers keep validating; sittings-support ignores the value.
	consentId: z.optional(Id),
	consumables: z.optional(z.array(NursingConsumableSchema)),
	note: z.optional(z.string()),
	patientId: Id,
	phase: z.enum(["post", "pre"]),
	vitals: z.optional(
		z.object({
			bpDia: z.optional(z.number()),
			bpSys: z.optional(z.number()),
			pulse: z.optional(z.number()),
			spo2: z.optional(z.number()),
			temp: z.optional(z.number()),
		}),
	),
});
const SittingFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	patientId: z.optional(z.string()),
});
const RecordHandoverSchema = z.object({
	branchId: BranchIdSchema,
	fromShift: z.enum(["evening", "morning", "night"]),
	notes: z.string().min(1, "Handover notes are required"),
	status: z.enum(["draft", "signed"]),
	toShift: z.enum(["evening", "morning", "night"]),
});
const HandoverFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	status: z.optional(z.enum(["draft", "signed"])),
});
const RecordChecklistSchema = z.object({
	branchId: BranchIdSchema,
	items: z.array(
		z.object({
			done: z.enum(["na", "no", "yes"]),
			label: z.string().min(1),
		}),
	),
	kind: z.optional(z.enum(["discharge", "general", "transfer"])),
	name: z.string().min(1, "Checklist name is required"),
	patientId: z.optional(z.string()),
});
const ChecklistFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	patientId: z.optional(z.string()),
});
const RecordTriageTagSchema = z.object({
	branchId: BranchIdSchema,
	patientId: Id,
	reason: z.string().min(1, "Triage reason is required"),
	tag: z.enum(["green", "red", "yellow"]),
});
const TriageTagFiltersSchema = z.object({
	...PaginationSchema.shape,
	branchId: BranchIdSchema,
	patientId: z.optional(z.string()),
});
const NursingBoardSchema = z.object({
	branchId: BranchIdSchema,
});
const NursingPatientRefSchema = z.object({
	branchId: BranchIdSchema,
	encounterId: z.optional(z.string()),
	patientId: Id,
});
type CreateNursingTaskInput = z.infer<typeof CreateNursingTaskSchema>;
type UpdateNursingTaskInput = z.infer<typeof UpdateNursingTaskSchema>;
type NursingTaskFilters = z.infer<typeof NursingTaskFiltersSchema>;
type TasksFromOrdersInput = z.infer<typeof TasksFromOrdersSchema>;
type CreateNursingNoteInput = z.infer<typeof CreateNursingNoteSchema>;
type NursingNoteFilters = z.infer<typeof NursingNoteFiltersSchema>;
type RecordVitalsInput = z.infer<typeof RecordVitalsSchema>;
type VitalsFilters = z.infer<typeof VitalsFiltersSchema>;
type RecordIoInput = z.infer<typeof RecordIoSchema>;
type IoFilters = z.infer<typeof IoFiltersSchema>;
type RecordPainInput = z.infer<typeof RecordPainSchema>;
type PainFilters = z.infer<typeof PainFiltersSchema>;
type RecordRiskScreenInput = z.infer<typeof RecordRiskScreenSchema>;
type RiskScreenFilters = z.infer<typeof RiskScreenFiltersSchema>;
type AdministerDrugInput = z.infer<typeof AdministerDrugSchema>;
type DrugAdminFilters = z.infer<typeof DrugAdminFiltersSchema>;
type RecordSittingInput = z.infer<typeof RecordSittingSchema>;
type SittingFilters = z.infer<typeof SittingFiltersSchema>;
type RecordHandoverInput = z.infer<typeof RecordHandoverSchema>;
type HandoverFilters = z.infer<typeof HandoverFiltersSchema>;
type RecordChecklistInput = z.infer<typeof RecordChecklistSchema>;
type ChecklistFilters = z.infer<typeof ChecklistFiltersSchema>;
type RecordTriageTagInput = z.infer<typeof RecordTriageTagSchema>;
type TriageTagFilters = z.infer<typeof TriageTagFiltersSchema>;
type NursingBoardInput = z.infer<typeof NursingBoardSchema>;
type NursingPatientRef = z.infer<typeof NursingPatientRefSchema>;
export {
	AdministerDrugSchema,
	ChecklistFiltersSchema,
	CreateNursingNoteSchema,
	CreateNursingTaskSchema,
	DrugAdminFiltersSchema,
	HandoverFiltersSchema,
	IoFiltersSchema,
	NursingBoardSchema,
	NursingConsumableSchema,
	NursingNoteFiltersSchema,
	NursingPatientRefSchema,
	NursingTaskFiltersSchema,
	PainFiltersSchema,
	RecordChecklistSchema,
	RecordHandoverSchema,
	RecordIoSchema,
	RecordPainSchema,
	RecordRiskScreenSchema,
	RecordSittingSchema,
	RecordTriageTagSchema,
	RecordVitalsSchema,
	RiskScreenFiltersSchema,
	SittingFiltersSchema,
	TasksFromOrdersSchema,
	TriageTagFiltersSchema,
	UpdateNursingTaskSchema,
	VitalsFiltersSchema,
};
export type {
	AdministerDrugInput,
	ChecklistFilters,
	CreateNursingNoteInput,
	CreateNursingTaskInput,
	DrugAdminFilters,
	HandoverFilters,
	IoFilters,
	NursingBoardInput,
	NursingNoteFilters,
	NursingPatientRef,
	NursingTaskFilters,
	PainFilters,
	RecordChecklistInput,
	RecordHandoverInput,
	RecordIoInput,
	RecordPainInput,
	RecordRiskScreenInput,
	RecordSittingInput,
	RecordTriageTagInput,
	RecordVitalsInput,
	RiskScreenFilters,
	SittingFilters,
	TasksFromOrdersInput,
	TriageTagFilters,
	UpdateNursingTaskInput,
	VitalsFilters,
};
