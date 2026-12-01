import { z } from "zod";

import { DRUG_ADMIN_STATUS, RESIDENT_STATUS, TASK_STATUS } from "#/utils/constants";

export const DrugAdminStatusSchema = z.enum(Object.values(DRUG_ADMIN_STATUS));
export const ObservationProfileHintSchema = z.enum([
	"encounter-intake",
	"triage",
	"bedside",
	"laboratory",
]);
export const ResidentStatusSchema = z.enum(Object.values(RESIDENT_STATUS));
export const TaskStatusSchema = z.enum(Object.values(TASK_STATUS));
export { DRUG_ADMIN_STATUS, RESIDENT_STATUS, TASK_STATUS } from "#/utils/constants";
