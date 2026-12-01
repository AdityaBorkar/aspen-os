import { Workflow } from "@aspen-os/platform/server";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { workspaceDashboard, workspaceWidget } from "#/db-schemas";
import { DASHBOARD_EVENTS } from "#/pubsub";
import { ImportDashboardSchema } from "#/types";
import type { WidgetPlacement } from "#/types";
import { AUDIT_ACTION, AUDIT_ENTITY_TYPE, WORKSPACE_ACCESS } from "#/utils/constants";
import { resolveActorId } from "#/workflow-steps/access-service";
import { parseWidgetConfig } from "#/workflows/dashboard/widget/utils";

const ImportInputSchema = z.object({ input: ImportDashboardSchema });
export const importDashboard = Workflow.name("workspace.dashboard.import")
	.input(ImportInputSchema)
	.handler(async ({ input }, ctx) => {
		const parsed = z.parse(ImportDashboardSchema, input);
		const ownerId = resolveActorId(ctx.actorId);
		const [dashboard] = await ctx.db
			.insert(workspaceDashboard)
			.values({
				access: parsed.access ?? WORKSPACE_ACCESS.PERSONAL,
				description: parsed.dashboard.description ?? null,
				metadata: parsed.dashboard.metadata,
				name: parsed.dashboard.name,
				owner_id: ownerId,
			})
			.returning();
		if (!dashboard) {
			throw new Error("Failed to import dashboard.");
		}
		const idMap = new Map<string, string>();
		await ctx.step.run("insert-widgets", async () => {
			// One multi-row statement instead of one round trip per widget.
			// RETURNING preserves VALUES order, so rows pair back by index.
			const values = parsed.widgets.map((snapshot) => ({
				config: parseWidgetConfig(snapshot.type, snapshot.config),
				dashboard_id: dashboard.id,
				domain: snapshot.domain ?? null,
				filter: snapshot.filter ?? null,
				title: snapshot.title,
				type: snapshot.type,
				view_id: snapshot.viewId ?? null,
			}));
			const inserted =
				values.length === 0 ? [] : await ctx.db.insert(workspaceWidget).values(values).returning();
			for (const [index, row] of inserted.entries()) {
				const sourceId = parsed.widgets[index]?.id ?? `index:${index}`;
				idMap.set(sourceId, row.id);
			}
		});
		// oxlint-disable eslint/id-length
		const layout = parsed.layout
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
			.filter((placement): placement is WidgetPlacement => placement !== null);
		// oxlint-enable eslint/id-length
		await ctx.db
			.update(workspaceDashboard)
			.set({ layout, updated_at: new Date() })
			.where(eq(workspaceDashboard.id, dashboard.id));
		await ctx.audit.write({
			action: AUDIT_ACTION.IMPORTED,
			crudAction: "create",
			entityId: dashboard.id,
			entityType: AUDIT_ENTITY_TYPE.DASHBOARD,
			metadata: { widgetCount: parsed.widgets.length },
		});
		await ctx.pubsub.publish(DASHBOARD_EVENTS.CREATED, {
			access: dashboard.access,
			dashboardId: dashboard.id,
			ownerId: dashboard.owner_id,
		});
		return dashboard;
	});
