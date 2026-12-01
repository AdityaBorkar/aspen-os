import { z } from "zod";

import {
	CONDITION_CLINICAL_VALUES,
	CONDITION_VERIFICATION_VALUES,
	MEDREQ_INTENT_VALUES,
	MEDREQ_STATUS_VALUES,
} from "#/fhir/registries";
import {
	APPOINTMENT_STATUS,
	AUDIT_ACTION,
	AUDIT_ENTITY_TYPE,
	BATCH_STATUS,
	CERTIFICATE_STATUS,
	CONSENT_STATUS,
	COUNSELLING_STATUS,
	DAILY_LOG_STATUS,
	DIAGNOSIS_KIND,
	DRUG_ADMIN_STATUS,
	ENCOUNTER_STATUS,
	GRN_STATUS,
	HANDOVER_STATUS,
	INVOICE_STATUS,
	LAB_JOB_STATUS,
	LAB_ORDER_STATUS,
	MESSAGE_STATUS,
	ORDER_KIND,
	ORDER_STATUS,
	PACKAGE_STATUS,
	PLAN_STATUS,
	PO_STATUS,
	QUEUE_TOKEN_STATUS,
	QUOTE_STATUS,
	RADIO_ORDER_STATUS,
	REGISTER_STATUS,
	REHAB_SITTING_STATUS,
	REPORT_STATUS,
	RESIDENT_STATUS,
	RISK_LEVEL,
	SALE_STATUS,
	SAMPLE_STATUS,
	SITTING_STATUS,
	STAGE_STATUS,
	TASK_STATUS,
	THERAPY_PACKAGE_STATUS,
	VIDEO_STATUS,
	VISIT_TYPE,
} from "#/utils/constants";

export const AppointmentStatusSchema = z.enum([
	...Object.values(APPOINTMENT_STATUS),
	"proposed",
	"pending",
	"arrived",
	"fulfilled",
	"noshow",
]);
export const QueueTokenStatusSchema = z.enum(Object.values(QUEUE_TOKEN_STATUS));
export const VideoStatusSchema = z.enum(Object.values(VIDEO_STATUS));
export const CertificateStatusSchema = z.enum(Object.values(CERTIFICATE_STATUS));
export const EncounterStatusSchema = z.enum([
	...Object.values(ENCOUNTER_STATUS),
	"in-progress",
	"finished",
]);
export const VisitTypeSchema = z.enum(Object.values(VISIT_TYPE));
export const DiagnosisKindSchema = z.enum(Object.values(DIAGNOSIS_KIND));
export const OrderStatusSchema = z.enum(Object.values(ORDER_STATUS));
export const OrderKindSchema = z.enum(Object.values(ORDER_KIND));
export const PlanStatusSchema = z.enum(Object.values(PLAN_STATUS));
export const StageStatusSchema = z.enum(Object.values(STAGE_STATUS));
export const QuoteStatusSchema = z.enum(Object.values(QUOTE_STATUS));
export const ConsentStatusSchema = z.enum(Object.values(CONSENT_STATUS));
export const LabJobStatusSchema = z.enum(Object.values(LAB_JOB_STATUS));
export const TherapyPackageStatusSchema = z.enum(Object.values(THERAPY_PACKAGE_STATUS));
export const SittingStatusSchema = z.enum(Object.values(SITTING_STATUS));
export const RehabSittingStatusSchema = z.enum(Object.values(REHAB_SITTING_STATUS));
export const CounsellingStatusSchema = z.enum(Object.values(COUNSELLING_STATUS));
export const RiskLevelSchema = z.enum(Object.values(RISK_LEVEL));
export const ResidentStatusSchema = z.enum(Object.values(RESIDENT_STATUS));
export const DailyLogStatusSchema = z.enum(Object.values(DAILY_LOG_STATUS));
export const InvoiceStatusSchema = z.enum(Object.values(INVOICE_STATUS));
// Canonical alias axis (HEALTHCARE-SPEC §3.2): ledger writes stay on
// InvoiceStatusSchema, while boundaries accept every legacy + canonical
// literal. Canonical inputs normalize to the ledger before any column
// comparison, and reads project fhir_status via the forward map.
export const InvoiceStatusAliasSchema = z.enum([
	...Object.values(INVOICE_STATUS),
	"issued",
	"balanced",
	"cancelled",
	"entered-in-error",
]);
// Canonical Condition axes (HEALTHCARE-SPEC §§3.2, 5). Stored on
// healthcare_condition; legacy kind/status inputs normalize into these.
export const ConditionClinicalStatusSchema = z.enum(CONDITION_CLINICAL_VALUES);
export const ConditionVerificationStatusSchema = z.enum(CONDITION_VERIFICATION_VALUES);
// Canonical MedicationRequest axes (HEALTHCARE-SPEC §§3.2, 8). New
// prescription headers default to active/order; stored in payload.fhir
// until a columnar promotion ships.
export const MedicationRequestStatusSchema = z.enum(MEDREQ_STATUS_VALUES);
export const MedicationRequestIntentSchema = z.enum(MEDREQ_INTENT_VALUES);
// Canonical observation profile hints (HEALTHCARE-SPEC §6). Each charting
// workflow fixes its own profile; callers may echo the hint for
// forward-compatibility. Values double as the provenance source.
export const ObservationProfileHintSchema = z.enum([
	"encounter-intake",
	"triage",
	"bedside",
	"laboratory",
]);
export const PackageStatusSchema = z.enum(Object.values(PACKAGE_STATUS));
export const SaleStatusSchema = z.enum(Object.values(SALE_STATUS));
export const PoStatusSchema = z.enum(Object.values(PO_STATUS));
export const GrnStatusSchema = z.enum(Object.values(GRN_STATUS));
export const BatchStatusSchema = z.enum(Object.values(BATCH_STATUS));
export const LabOrderStatusSchema = z.enum(Object.values(LAB_ORDER_STATUS));
export const SampleStatusSchema = z.enum(Object.values(SAMPLE_STATUS));
export const RadioOrderStatusSchema = z.enum(Object.values(RADIO_ORDER_STATUS));
export const TaskStatusSchema = z.enum(Object.values(TASK_STATUS));
export const DrugAdminStatusSchema = z.enum(Object.values(DRUG_ADMIN_STATUS));
export const HandoverStatusSchema = z.enum(Object.values(HANDOVER_STATUS));
export const RegisterStatusSchema = z.enum(Object.values(REGISTER_STATUS));
export const MessageStatusSchema = z.enum(Object.values(MESSAGE_STATUS));
export const ReportStatusSchema = z.enum(Object.values(REPORT_STATUS));
export const AuditActionSchema = z.enum(Object.values(AUDIT_ACTION));
export const AuditEntityTypeSchema = z.enum(Object.values(AUDIT_ENTITY_TYPE));
export {
	APPOINTMENT_STATUS,
	AUDIT_ACTION,
	AUDIT_ENTITY_TYPE,
	BATCH_STATUS,
	CERTIFICATE_STATUS,
	CONSENT_STATUS,
	COUNSELLING_STATUS,
	DAILY_LOG_STATUS,
	DIAGNOSIS_KIND,
	DRUG_ADMIN_STATUS,
	ENCOUNTER_STATUS,
	GRN_STATUS,
	HANDOVER_STATUS,
	INVOICE_STATUS,
	LAB_JOB_STATUS,
	LAB_ORDER_STATUS,
	MESSAGE_STATUS,
	ORDER_KIND,
	ORDER_STATUS,
	PACKAGE_STATUS,
	PLAN_STATUS,
	PO_STATUS,
	QUOTE_STATUS,
	QUEUE_TOKEN_STATUS,
	RADIO_ORDER_STATUS,
	REGISTER_STATUS,
	REHAB_SITTING_STATUS,
	REPORT_STATUS,
	RESIDENT_STATUS,
	RISK_LEVEL,
	SALE_STATUS,
	SAMPLE_STATUS,
	SITTING_STATUS,
	STAGE_STATUS,
	TASK_STATUS,
	THERAPY_PACKAGE_STATUS,
	VIDEO_STATUS,
	VISIT_TYPE,
};
