import { z } from "zod";

import {
	ConditionVerificationStatusSchema,
	MedicationRequestIntentSchema,
	MedicationRequestStatusSchema,
	ObservationProfileHintSchema,
} from "#/schemas/enums";
import { BranchIdSchema } from "#/schemas/utils";

const EncounterId = z.string().min(1, "Encounter ID is required");
export const EncounterSpecialtySchema = z.enum([
	"allopathy",
	"dental",
	"ayush",
	"physio",
	"speech",
	"psych",
]);
export type EncounterSpecialty = z.infer<typeof EncounterSpecialtySchema>;
export const EncounterVisitTypeSchema = z.enum(["new", "followup", "casualty", "tele"]);
export type EncounterVisitType = z.infer<typeof EncounterVisitTypeSchema>;
export const CreateEncounterSchema = z.object({
	appointmentId: z.optional(z.string()),
	branchId: BranchIdSchema,
	patientId: z.string().min(1, "Patient ID is required"),
	specialty: EncounterSpecialtySchema,
	visitType: EncounterVisitTypeSchema,
});
export type CreateEncounterInput = z.infer<typeof CreateEncounterSchema>;
export const EncounterIdSchema = z.object({ id: EncounterId });
export type EncounterIdInput = z.infer<typeof EncounterIdSchema>;
export const AddDiagnosisSchema = z.object({
	code: z.string().min(1, "Diagnosis code is required"),
	encounterId: EncounterId,
	kind: z.optional(z.enum(["provisional", "confirmed"])).default("provisional"),
	label: z.string().min(1, "Diagnosis label is required"),
	patientId: z.string().min(1, "Patient ID is required"),
	primary: z.optional(z.boolean()).default(false),
	// Canonical alias (HEALTHCARE-SPEC §§3.2, 5): when present it wins over
	// kind for the healthcare_condition.verification_status dual-write;
	// otherwise kind normalizes (provisional/confirmed map 1:1).
	verificationStatus: z.optional(ConditionVerificationStatusSchema),
});
export type AddDiagnosisInput = z.infer<typeof AddDiagnosisSchema>;
export const PrescriptionItemSchema = z.object({
	days: z.number().int(),
	dose: z.string().min(1, "Dose is required"),
	drug: z.string().min(1, "Drug name is required"),
	frequency: z.optional(z.string().min(1)),
	warnings: z.optional(z.array(z.string())),
});
export type PrescriptionItem = z.infer<typeof PrescriptionItemSchema>;
export const PrescribeSchema = z.object({
	acknowledgedWarnings: z.optional(z.array(z.string())),
	encounterId: EncounterId,
	// Canonical header axis (HEALTHCARE-SPEC §§3.2, 8): prescription header
	// status defaults to active and intent to order, stored in
	// payload.fhir until a columnar promotion ships. Items[] stay the
	// line source and fan out to healthcare_prescription_line rows.
	intent: z.optional(MedicationRequestIntentSchema).default("order"),
	items: z.array(PrescriptionItemSchema),
	patientId: z.string().min(1, "Patient ID is required"),
	status: z.optional(MedicationRequestStatusSchema).default("active"),
});
export type PrescribeInput = z.infer<typeof PrescribeSchema>;
export const RefillSchema = z.object({
	encounterId: EncounterId,
	patientId: z.string().min(1, "Patient ID is required"),
	prescriptionId: z.string().min(1, "Prescription ID is required"),
});
export type RefillInput = z.infer<typeof RefillSchema>;
export const PlaceOrderSchema = z.object({
	encounterId: EncounterId,
	item: z.string().min(1, "Order item is required"),
	kind: z.enum(["lab", "radiology", "pharmacy", "procedure", "referral", "nursing"]),
	note: z.optional(z.string()),
	patientId: z.string().min(1, "Patient ID is required"),
	receivingUnit: z.optional(z.string().min(1)),
});
export type PlaceOrderInput = z.infer<typeof PlaceOrderSchema>;
export const RecordVitalsSchema = z.object({
	bp: z.optional(z.string()),
	encounterId: EncounterId,
	patientId: z.string().min(1, "Patient ID is required"),
	// Canonical profile hint (HEALTHCARE-SPEC §6): accepted for
	// forward-compatibility and echoed to payload.fhir; the workflow fixes
	// profile/source to encounter-intake for the observation rows.
	profile: z.optional(ObservationProfileHintSchema),
	pulse: z.optional(z.number().int()),
	spo2: z.optional(z.number().int()),
	tempC: z.optional(z.number()),
	weightKg: z.optional(z.number()),
});
export type RecordVitalsInput = z.infer<typeof RecordVitalsSchema>;
export const SetFollowUpSchema = z.object({
	at: z.string().min(1, "Follow-up date is required"),
	encounterId: EncounterId,
	note: z.optional(z.string()),
	patientId: z.string().min(1, "Patient ID is required"),
});
export type SetFollowUpInput = z.infer<typeof SetFollowUpSchema>;
export const AddEncounterAddendumSchema = z.object({
	encounterId: EncounterId,
	note: z.string().min(1, "Addendum note is required"),
});
export type AddEncounterAddendumInput = z.infer<typeof AddEncounterAddendumSchema>;
export const UpdateEncounterSchema = z.object({
	id: EncounterId,
	patch: z.object({
		appointmentId: z.optional(z.string()),
		specialty: z.optional(EncounterSpecialtySchema),
		visitType: z.optional(EncounterVisitTypeSchema),
	}),
});
export type UpdateEncounterInput = z.infer<typeof UpdateEncounterSchema>;
export const EncounterFiltersSchema = z.object({
	appointmentId: z.optional(z.string()),
	branchId: BranchIdSchema,
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	patientId: z.optional(z.string()),
	specialty: z.optional(z.string()),
	status: z.optional(z.string()),
});
export type EncounterFiltersInput = z.infer<typeof EncounterFiltersSchema>;
