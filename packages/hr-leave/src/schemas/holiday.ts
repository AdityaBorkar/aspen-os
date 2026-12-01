import { z } from "zod";

import { HolidayTypeSchema } from "#/schemas/enums";
import { NameSchema } from "#/schemas/utils";
// Holiday List
export const CreateHolidayListSchema = z.object({
	description: z.optional(z.nullable(z.string())),
	name: NameSchema,
	weeklyOffDays: z.optional(z.nullable(z.array(z.string()))),
	year: z.number(),
});
export type CreateHolidayListInput = z.infer<typeof CreateHolidayListSchema>;
export const UpdateHolidayListSchema = z.object({
	...CreateHolidayListSchema.partial().shape,
	isActive: z.optional(z.boolean()),
});
export type UpdateHolidayListInput = z.infer<typeof UpdateHolidayListSchema>;
// Holiday
export const CreateHolidaySchema = z.object({
	date: z.string().min(1, "Date is required"),
	description: z.optional(z.nullable(z.string())),
	holidayListId: z.string().min(1, "Holiday list ID is required"),
	name: NameSchema,
	type: z.optional(HolidayTypeSchema),
});
export type CreateHolidayInput = z.infer<typeof CreateHolidaySchema>;
export const UpdateHolidaySchema = CreateHolidaySchema.omit({ holidayListId: true }).partial();
export type UpdateHolidayInput = z.infer<typeof UpdateHolidaySchema>;
