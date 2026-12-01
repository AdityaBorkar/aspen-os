import { z } from "zod";

export const FhirHintSchema = z.object({
	id: z.string().min(1, "FHIR hint id is required"),
	mapsTo: z.optional(z.string()),
	resourceType: z.string().min(1, "FHIR hint resourceType is required"),
});
export type FhirHintInput = z.infer<typeof FhirHintSchema>;
export function toFhirHint(resourceType: string, id: string): FhirHintInput {
	return { id, mapsTo: `${resourceType}/${id}`, resourceType };
}
export const NURSING_ORDER_MIRROR_VERSION = 1 as const;
export const NursingOrderMirrorSchema = z.object({
	dueAt: z.nullish(z.string()),
	encounterId: z.nullish(z.string()),
	healthcareTaskId: z.string(),
	kind: z.nullish(z.string()),
	orderId: z.nullish(z.string()),
	patientId: z.string(),
	status: z.optional(z.string()),
	title: z.string(),
	version: z
		.optional(z.literal(NURSING_ORDER_MIRROR_VERSION))
		.default(NURSING_ORDER_MIRROR_VERSION),
});
export type NursingOrderMirrorInput = z.infer<typeof NursingOrderMirrorSchema>;
