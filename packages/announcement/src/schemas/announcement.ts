import { z } from "zod";

import { AnnouncementPrioritySchema, AnnouncementStatusSchema } from "#/schemas/enums";
// Audience targeting is intentionally narrow: everyone, all employee users,
// or an explicit list of employee groups.
export const AnnouncementAudienceSchema = z.object({
	ids: z.optional(z.array(z.string())),
	type: z.enum({
		all: "all",
		groups: "groups",
		hr_users: "hr_users",
	}),
});
export type AnnouncementAudienceInput = z.infer<typeof AnnouncementAudienceSchema>;
export const CreateAnnouncementSchema = z.object({
	audience: AnnouncementAudienceSchema,
	body: z.string().min(1, "Body is required"),
	priority: z.optional(AnnouncementPrioritySchema).default("normal"),
	requireAcknowledgement: z.optional(z.boolean()).default(false),
	scheduleAt: z.optional(z.string()),
	title: z.string().min(1, "Title is required"),
});
export type CreateAnnouncementInput = z.infer<typeof CreateAnnouncementSchema>;
export const UpdateAnnouncementSchema = z.object({
	...CreateAnnouncementSchema.omit({ scheduleAt: true }).partial().shape,
	priority: z.optional(AnnouncementPrioritySchema),
	requireAcknowledgement: z.optional(z.boolean()),
});
export type UpdateAnnouncementInput = z.infer<typeof UpdateAnnouncementSchema>;
// oxlint-disable eslint/id-length
export const AnnouncementFiltersSchema = z.object({
	author: z.optional(z.string()),
	fromDate: z.optional(z.string()),
	pinned: z.optional(z.boolean()),
	priority: z.optional(AnnouncementPrioritySchema),
	q: z.optional(z.string()),
	status: z.optional(AnnouncementStatusSchema),
	toDate: z.optional(z.string()),
});
// oxlint-enable eslint/id-length
export type AnnouncementFilters = z.infer<typeof AnnouncementFiltersSchema>;
export const RecipientListFiltersSchema = z.object({
	deliveredOnly: z.optional(z.boolean()),
	limit: z.optional(z.number()).default(50),
	offset: z.optional(z.number()).default(0),
});
export type RecipientListFilters = z.infer<typeof RecipientListFiltersSchema>;
