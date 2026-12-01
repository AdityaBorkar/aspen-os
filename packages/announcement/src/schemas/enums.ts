import { z } from "zod";

export const AnnouncementStatusSchema = z.enum({
	archived: "archived",
	draft: "draft",
	published: "published",
	scheduled: "scheduled",
});
export const AnnouncementPrioritySchema = z.enum({
	important: "important",
	normal: "normal",
	urgent: "urgent",
});
