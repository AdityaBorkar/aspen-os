import type { SchemaMap } from "@aspen-os/platform/server";

export {
	healthcareNursingTask,
	healthcareNursingNote,
	healthcareNursingVitals,
	healthcareIoEntry,
	healthcarePainScore,
	healthcareNursingRiskScreen,
	healthcareDrugAdministration,
	healthcareNursingEscalation,
	healthcareDaycareSitting,
	healthcareNursingChecklist,
	healthcareHandover,
	healthcareTriageTag,
} from "#/db-schemas/nursing";
export {
	healthcareResident,
	healthcareBedAssignment,
	healthcareGeriatricScore,
	healthcarePolypharmacyReview,
	healthcareDailyLog,
	healthcareRound,
	healthcareVisitLog,
	healthcareStayCharge,
} from "#/db-schemas/residents";
export {
	healthcareEncounter,
	healthcareEncounterDiagnosis,
	healthcarePrescription,
	healthcareVitals,
	healthcareClinicOrder,
	healthcareFollowUp,
	healthcareEncounterAddendum,
} from "#/db-schemas/encounters";
export { healthcareObservation } from "#/db-schemas/observation";
export {
	healthcareInvoice,
	healthcareReceipt,
	healthcarePackageBalance,
	healthcarePricelist,
	healthcareCreditDebitNote,
	healthcareAdvance,
} from "#/db-schemas/billing";
export { healthcareCounter } from "#/db-schemas/counter";

import {
	healthcareAdvance,
	healthcareCreditDebitNote,
	healthcareInvoice,
	healthcarePackageBalance,
	healthcarePricelist,
	healthcareReceipt,
} from "#/db-schemas/billing";
import { healthcareCounter } from "#/db-schemas/counter";
import {
	healthcareClinicOrder,
	healthcareEncounter,
	healthcareEncounterAddendum,
	healthcareEncounterDiagnosis,
	healthcareFollowUp,
	healthcarePrescription,
	healthcareVitals,
} from "#/db-schemas/encounters";
import {
	healthcareDaycareSitting,
	healthcareDrugAdministration,
	healthcareHandover,
	healthcareIoEntry,
	healthcareNursingChecklist,
	healthcareNursingEscalation,
	healthcareNursingNote,
	healthcareNursingRiskScreen,
	healthcareNursingTask,
	healthcareNursingVitals,
	healthcarePainScore,
	healthcareTriageTag,
} from "#/db-schemas/nursing";
import { healthcareObservation } from "#/db-schemas/observation";
import {
	healthcareBedAssignment,
	healthcareDailyLog,
	healthcareGeriatricScore,
	healthcarePolypharmacyReview,
	healthcareResident,
	healthcareRound,
	healthcareStayCharge,
	healthcareVisitLog,
} from "#/db-schemas/residents";

export const inpatientTables: SchemaMap = {
	healthcareAdvance,
	healthcareBedAssignment,
	healthcareClinicOrder,
	healthcareCounter,
	healthcareCreditDebitNote,
	healthcareDailyLog,
	healthcareDaycareSitting,
	healthcareDrugAdministration,
	healthcareEncounter,
	healthcareEncounterAddendum,
	healthcareEncounterDiagnosis,
	healthcareFollowUp,
	healthcareGeriatricScore,
	healthcareHandover,
	healthcareInvoice,
	healthcareIoEntry,
	healthcareNursingChecklist,
	healthcareNursingEscalation,
	healthcareNursingNote,
	healthcareNursingRiskScreen,
	healthcareNursingTask,
	healthcareNursingVitals,
	healthcareObservation,
	healthcarePackageBalance,
	healthcarePainScore,
	healthcarePolypharmacyReview,
	healthcarePrescription,
	healthcarePricelist,
	healthcareReceipt,
	healthcareResident,
	healthcareRound,
	healthcareStayCharge,
	healthcareTriageTag,
	healthcareVisitLog,
	healthcareVitals,
} as const;

export const control_plane_schemas = {} as const;

export const tenant_schemas: SchemaMap = inpatientTables;
