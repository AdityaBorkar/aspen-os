import { z } from "zod";

import { BranchIdSchema, NameSchema } from "#/schemas/utils";

export const WeekdaySchema = z.enum(["mon", "tue", "wed", "thu", "fri", "sat", "sun"]);
export type Weekday = z.infer<typeof WeekdaySchema>;
const PractitionerId = z.string().min(1, "Practitioner ID is required");
const CreatePractitionerBaseSchema = z.object({
	branchId: BranchIdSchema,
	email: z.optional(z.string()),
	languages: z.optional(z.array(z.string())),
	name: NameSchema,
	overallYrs: z.optional(z.number().int()),
	phone: z.optional(z.string()),
	specialistYrs: z.optional(z.number().int()),
	specialty: z.optional(z.string()),
});
type CreatePractitionerBase = z.infer<typeof CreatePractitionerBaseSchema>;
export const CreatePractitionerSchema = CreatePractitionerBaseSchema.refine(
	(value: CreatePractitionerBase) => {
		if (value.specialistYrs === undefined || value.overallYrs === undefined) {
			return true;
		}
		return value.specialistYrs <= value.overallYrs;
	},
	"Specialist years cannot exceed overall years",
);
export type CreatePractitionerInput = z.infer<typeof CreatePractitionerSchema>;
export const UpdatePractitionerSchema = z.object({
	id: PractitionerId,
	patch: z.object({
		email: z.optional(z.string()),
		languages: z.optional(z.array(z.string())),
		name: z.optional(NameSchema),
		overallYrs: z.optional(z.number().int()),
		phone: z.optional(z.string()),
		specialistYrs: z.optional(z.number().int()),
		specialty: z.optional(z.string()),
	}),
});
export type UpdatePractitionerInput = z.infer<typeof UpdatePractitionerSchema>;
export const PractitionerFiltersSchema = z.object({
	branchId: BranchIdSchema,
	limit: z.optional(z.number().int()),
	offset: z.optional(z.number().int()),
	search: z.optional(z.string()),
	specialty: z.optional(z.string()),
	status: z.optional(z.string()),
});
export type PractitionerFiltersInput = z.infer<typeof PractitionerFiltersSchema>;
export const PractitionerIdSchema = z.object({ id: PractitionerId });
export type PractitionerIdInput = z.infer<typeof PractitionerIdSchema>;
export const CreateRegistrationSchema = z.object({
	branchId: BranchIdSchema,
	council: z.string().min(1, "Council is required"),
	practitionerId: PractitionerId,
	regNo: z.string().min(1, "Registration number is required"),
	year: z.optional(z.number().int()),
});
export type CreateRegistrationInput = z.infer<typeof CreateRegistrationSchema>;
export const CreateEducationSchema = z.object({
	branchId: BranchIdSchema,
	degree: z.string().min(1, "Degree is required"),
	institute: z.optional(z.string()),
	practitionerId: PractitionerId,
	year: z.optional(z.number().int()),
});
export type CreateEducationInput = z.infer<typeof CreateEducationSchema>;
export const CreatePostingSchema = z.object({
	branchId: BranchIdSchema,
	facilityId: z.optional(z.string()),
	from: z.string().min(1, "Posting start is required"),
	practitionerId: PractitionerId,
	to: z.optional(z.string()),
});
export type CreatePostingInput = z.infer<typeof CreatePostingSchema>;
export const SetPractitionerScheduleSchema = z.object({
	branchId: BranchIdSchema,
	bufferMin: z.optional(z.number().int()).default(0),
	emergencyCount: z.optional(z.number().int()).default(0),
	end: z.string().min(1, "End time is required"),
	facilityId: z.optional(z.string()),
	practitionerId: PractitionerId,
	slotMin: z.optional(z.number().int()).default(15),
	start: z.string().min(1, "Start time is required"),
	videoFlag: z.optional(z.boolean()).default(false),
	weekday: WeekdaySchema,
});
export type SetPractitionerScheduleInput = z.infer<typeof SetPractitionerScheduleSchema>;
export const SetPractitionerFeeSchema = z.object({
	amount: z.number(),
	branchId: BranchIdSchema,
	effectiveFrom: z.optional(z.string()),
	practitionerId: PractitionerId,
	serviceId: z.optional(z.string()),
});
export type SetPractitionerFeeInput = z.infer<typeof SetPractitionerFeeSchema>;
export const CreateLeaveBlockSchema = z.object({
	branchId: BranchIdSchema,
	from: z.string().min(1, "Leave start is required"),
	practitionerId: PractitionerId,
	reason: z.optional(z.string()),
	to: z.string().min(1, "Leave end is required"),
});
export type CreateLeaveBlockInput = z.infer<typeof CreateLeaveBlockSchema>;
export const PractitionerConflictQuerySchema = z.object({
	from: z.string().min(1, "Range start is required"),
	practitionerId: PractitionerId,
	to: z.string().min(1, "Range end is required"),
});
export type PractitionerConflictQueryInput = z.infer<typeof PractitionerConflictQuerySchema>;
export const NextFreeSlotQuerySchema = z.object({
	branchId: BranchIdSchema,
	from: z.optional(z.string()),
	practitionerId: PractitionerId,
});
export type NextFreeSlotQueryInput = z.infer<typeof NextFreeSlotQuerySchema>;
