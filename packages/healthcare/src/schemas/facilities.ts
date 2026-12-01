import { z } from "zod";

import { BranchIdSchema, NameSchema } from "#/schemas/utils";

export const FacilityCategorySchema = z.enum([
	"consultation",
	"procedure",
	"diagnostics",
	"pharmacy",
	"ward",
	"tele",
	"support",
]);
export type FacilityCategory = z.infer<typeof FacilityCategorySchema>;
export const FacilityWeekdaySchema = z.enum(["mon", "tue", "wed", "thu", "fri", "sat", "sun"]);
export type FacilityWeekday = z.infer<typeof FacilityWeekdaySchema>;
const FacilityId = z.string().min(1, "Facility ID is required");
export const CreateFacilitySchema = z.object({
	branchId: BranchIdSchema,
	category: FacilityCategorySchema,
	code: z.optional(z.string()),
	name: NameSchema,
});
export type CreateFacilityInput = z.infer<typeof CreateFacilitySchema>;
export const UpdateFacilitySchema = z.object({
	id: FacilityId,
	patch: z.object({
		category: z.optional(FacilityCategorySchema),
		code: z.optional(z.string()),
		name: z.optional(NameSchema),
	}),
});
export type UpdateFacilityInput = z.infer<typeof UpdateFacilitySchema>;
export const FacilityFiltersSchema = z.object({
	branchId: BranchIdSchema,
	category: z.optional(FacilityCategorySchema),
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	search: z.optional(z.string()),
	status: z.optional(z.string()),
});
export type FacilityFiltersInput = z.infer<typeof FacilityFiltersSchema>;
export const FacilityIdSchema = z.object({ id: FacilityId });
export type FacilityIdInput = z.infer<typeof FacilityIdSchema>;
export const SetFacilityScheduleSchema = z.object({
	branchId: BranchIdSchema,
	close: z.string().min(1, "Close time is required"),
	facilityId: FacilityId,
	open: z.string().min(1, "Open time is required"),
	weekday: FacilityWeekdaySchema,
});
export type SetFacilityScheduleInput = z.infer<typeof SetFacilityScheduleSchema>;
export const CreateFacilityBlockSchema = z.object({
	branchId: BranchIdSchema,
	facilityId: FacilityId,
	from: z.string().min(1, "Block start is required"),
	reason: z.optional(z.string()),
	to: z.string().min(1, "Block end is required"),
});
export type CreateFacilityBlockInput = z.infer<typeof CreateFacilityBlockSchema>;
export const FacilityOverlapQuerySchema = z.object({
	branchId: BranchIdSchema,
	facilityId: FacilityId,
	from: z.string().min(1, "Range start is required"),
	to: z.string().min(1, "Range end is required"),
});
export type FacilityOverlapQueryInput = z.infer<typeof FacilityOverlapQuerySchema>;
export const OccupyFacilitySchema = z.object({
	branchId: BranchIdSchema,
	facilityId: FacilityId,
	note: z.optional(z.string()),
});
export type OccupyFacilityInput = z.infer<typeof OccupyFacilitySchema>;
export const ReleaseFacilitySchema = z.object({
	branchId: BranchIdSchema,
	facilityId: FacilityId,
	note: z.optional(z.string()),
});
export type ReleaseFacilityInput = z.infer<typeof ReleaseFacilitySchema>;
export const LogSterilizationSchema = z.object({
	at: z.string().min(1, "Log time is required"),
	branchId: BranchIdSchema,
	by: z.optional(z.string()),
	facilityId: FacilityId,
	item: z.string().min(1, "Item is required"),
	method: z.string().min(1, "Method is required"),
});
export type LogSterilizationInput = z.infer<typeof LogSterilizationSchema>;
export const FacilityStatusQuerySchema = z.object({ branchId: BranchIdSchema });
export type FacilityStatusQueryInput = z.infer<typeof FacilityStatusQuerySchema>;
