import { z } from "zod";

import { CONDITION_VERIFICATION_VALUES } from "#/fhir/registries";

export const ConditionVerificationStatusSchema = z.enum(CONDITION_VERIFICATION_VALUES);
