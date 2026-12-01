import { z } from "zod";

export const FhirCodingSchema = z.object({
	code: z.string().min(1, "Coding code is required"),
	display: z.optional(z.string()),
	system: z.optional(z.string()),
});
export const FhirCodeableConceptSchema = z.object({
	coding: z.optional(z.array(FhirCodingSchema)),
	text: z.optional(z.string()),
});
export const FhirExtensionSchema = z.object({
	url: z.string().min(1, "Extension URL is required"),
	valueCodeableConcept: z.optional(FhirCodeableConceptSchema),
	valueString: z.optional(z.string()),
});
export type FhirCodingInput = z.infer<typeof FhirCodingSchema>;
export type FhirCodeableConceptInput = z.infer<typeof FhirCodeableConceptSchema>;
export type FhirExtensionInput = z.infer<typeof FhirExtensionSchema>;
