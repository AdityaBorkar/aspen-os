import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { announcement } from "#/db-schemas";
import { fetchAnnouncementById } from "#/utils/announcement-utils";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const cancelScheduleAnnouncement = Workflow.name("announcement.schedule.cancel")
	.input(InputSchema)
	.handler(async ({ id }, ctx) => {
		const existing = await fetchAnnouncementById(ctx.db, id);
		if (existing.status !== "scheduled") {
			throw new Error("Only scheduled announcements can have their schedule cancelled.");
		}
		const [updated] = await ctx.db
			.update(announcement)
			.set({ scheduled_for: null, status: "draft", updated_at: new Date() })
			.where(eq(announcement.id, id))
			.returning();
		return updated;
	});
