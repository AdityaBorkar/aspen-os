import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { workspaceDashboard, workspaceWidget } from "#/db-schemas";
import { DASHBOARD_EVENTS } from "#/pubsub";
import { IdSchema } from "#/types";
import { AUDIT_ACTION, AUDIT_ENTITY_TYPE, WORKSPACE_ACCESS } from "#/utils/constants";
import { assertCanAccess, resolveActorId } from "#/workflow-steps/access-service";
import { fetchDashboardStep } from "#/workflow-steps/fetch-dashboard";

const DuplicateInputSchema = z.object({ id: IdSchema });
export const duplicateDashboard = Workflow.name("workspace.dashboard.duplicate")
	.input(DuplicateInputSchema)
	.handler(async ({ id }, ctx) => {
		const dashboard = await ctx.step.run(fetchDashboardStep, { id });
		assertCanAccess(dashboard, ctx.actorId);
		const ownerId = resolveActorId(ctx.actorId);
		const widgets = await ctx.db
			.select()
			.from(workspaceWidget)
			.where(eq(workspaceWidget.dashboard_id, id));
		const [duplicate] = await ctx.db
			.insert(workspaceDashboard)
			.values({
				access: WORKSPACE_ACCESS.PERSONAL,
				description: dashboard.description,
				metadata: dashboard.metadata,
				name: dashboard.name,
				owner_id: ownerId,
			})
			.returning();
		if (!duplicate) {
			throw new Error("Failed to duplicate dashboard.");
		}
		const idMap = new Map<string, string>();
		await ctx.step.run("copy-widgets", async () => {
			// One multi-row statement instead of one round trip per widget.
			// RETURNING preserves VALUES order, so rows pair back by index.
			const values = widgets.map((widget) => ({
				config: widget.config,
				dashboard_id: duplicate.id,
				domain: widget.domain,
				filter: widget.filter,
				title: widget.title,
				type: widget.type,
				view_id: widget.view_id,
			}));
			const inserted =
				values.length === 0 ? [] : await ctx.db.insert(workspaceWidget).values(values).returning();
			for (const [index, row] of inserted.entries()) {
				const originalId = widgets[index]?.id;
				if (originalId) {
					idMap.set(originalId, row.id);
				}
			}
		});
		// oxlint-disable eslint/id-length
		const layout = dashboard.layout
			.map((placement) => {
				const newId = idMap.get(placement.widgetId);
				return newId
					? {
							h: placement.h,
							w: placement.w,
							widgetId: newId,
							x: placement.x,
							y: placement.y,
						}
					: null;
			})
			.filter((placement): placement is NonNullable<typeof placement> => placement !== null);
		// oxlint-enable eslint/id-length
		await ctx.db
			.update(workspaceDashboard)
			.set({ layout, updated_at: new Date() })
			.where(eq(workspaceDashboard.id, duplicate.id));
		await ctx.audit.write({
			action: AUDIT_ACTION.DUPLICATED,
			crudAction: "create",
			entityId: duplicate.id,
			entityType: AUDIT_ENTITY_TYPE.DASHBOARD,
			metadata: { sourceDashboardId: id, widgetCount: widgets.length },
		});
		await ctx.pubsub.publish(DASHBOARD_EVENTS.DUPLICATED, {
			dashboardId: id,
			duplicateId: duplicate.id,
		});
		return duplicate;
	});
