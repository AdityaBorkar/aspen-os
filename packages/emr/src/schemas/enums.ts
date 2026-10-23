import { picklist } from "valibot";

import { CONDITION_VERIFICATION_VALUES } from "#/fhir/registries";

export const ConditionVerificationStatusSchema = picklist(CONDITION_VERIFICATION_VALUES);
