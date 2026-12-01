import { z } from "zod";

import { EntityTypeSchema } from "#/schemas/enums";
import { HexColorSchema, LabelNameSchema } from "#/schemas/utils";

export const CreateLabelSchema = z
	.object({
		color: HexColorSchema,
		isGlobal: z.optional(z.boolean()).default(false),
		name: LabelNameSchema,
		ownerId: z.optional(z.nullable(z.string())),
	})
	.refine(
		(value) => value.isGlobal || Boolean(value.ownerId),
		"Personal labels must have an ownerId. Set isGlobal=true for org-wide labels.",
	);
export type CreateLabelInput = z.infer<typeof CreateLabelSchema>;
export const UpdateLabelSchema = z.object({
	color: z.optional(HexColorSchema),
	isGlobal: z.optional(z.boolean()),
	name: z.optional(LabelNameSchema),
	ownerId: z.optional(z.nullable(z.string())),
});
export type UpdateLabelInput = z.infer<typeof UpdateLabelSchema>;
export const ApplyLabelSchema = z.object({
	appliedBy: z.string().min(1, "appliedBy is required"),
	entityId: z.string().min(1, "entityId is required"),
	entityType: EntityTypeSchema,
	labelId: z.string().min(1, "labelId is required"),
});
export type ApplyLabelInput = z.infer<typeof ApplyLabelSchema>;
export const ListLabelsOptionsSchema = z.object({
	includeGlobal: z.optional(z.boolean()).default(true),
	limit: z.optional(z.number()).default(50),
	offset: z.optional(z.number()).default(0),
	ownerId: z.optional(z.string()),
});
export type ListLabelsOptions = z.infer<typeof ListLabelsOptionsSchema>;
export const ListByLabelOptionsSchema = z.object({
	limit: z.optional(z.number()).default(50),
	offset: z.optional(z.number()).default(0),
});
export type ListByLabelOptions = z.infer<typeof ListByLabelOptionsSchema>;
/**
 * Runtime invariant shared by label create/update: personal labels must carry
 * an ownerId, global labels may omit it.
 */
export function assertLabelOwner(
	isGlobal: boolean | undefined,
	ownerId: string | null | undefined,
): void {
	if (isGlobal === false && (ownerId === null || ownerId === undefined)) {
		throw new Error("Personal labels must have an ownerId. Set isGlobal=true for org-wide labels.");
	}
	if (!isGlobal && !ownerId) {
		throw new Error("Personal labels must have an ownerId. Set isGlobal=true for org-wide labels.");
	}
}
