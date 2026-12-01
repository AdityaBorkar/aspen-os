import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { healthcareNursingTask } from "#/db-schemas/nursing";
import { NURSING_ORDER_MIRROR_VERSION } from "#/fhir/event-hint";
import { NURSING_EVENTS } from "#/pubsub";
import { BranchIdSchema } from "#/schemas/utils";
import { AUDIT_ACTION, AUDIT_ENTITY_TYPE } from "#/utils/constants";

const MirrorOrdersSchema = z.object({
	branchId: BranchIdSchema,
	encounterId: z.optional(z.string()),
	orders: z.optional(
		z.array(
			z.object({
				dueAt: z.optional(z.string()),
				encounterId: z.optional(z.string()),
				kind: z.optional(z.string()).default("general"),
				orderId: z.optional(z.string()),
				patientId: z.string().min(1),
				title: z.string().min(1),
			}),
		),
	),
	patientId: z.optional(z.string()),
});
const TasksFromOrdersInputSchema = z.object({ input: MirrorOrdersSchema });
export const tasksFromOrders = Workflow.name("inpatient.nursing.tasks-from-orders")
	.input(TasksFromOrdersInputSchema)
	.handler(async ({ input }, ctx) => {
		const parsed = z.parse(MirrorOrdersSchema, input);
		const branchId = parsed.branchId ?? "main";
		const orders = (parsed.orders ?? []).filter((order) => {
			if (parsed.encounterId && order.encounterId && parsed.encounterId !== order.encounterId) {
				return false;
			}
			if (parsed.patientId && parsed.patientId !== order.patientId) {
				return false;
			}
			return true;
		});
		const mirrored: {
			dueAt: string | null;
			encounterId: string | null;
			healthcareTaskId: string;
			kind: string;
			orderId: string | null;
			patientId: string;
			status: string;
			title: string;
			version: typeof NURSING_ORDER_MIRROR_VERSION;
		}[] = [];
		// oxlint-disable eslint/no-await-in-loop
		for (const order of orders) {
			const [row] = await ctx.step.run(`mirror-${order.orderId ?? order.title}`, async () =>
				ctx.db
					.insert(healthcareNursingTask)
					.values({
						branch_id: branchId,
						due_at: order.dueAt ? new Date(order.dueAt) : null,
						encounter_id: order.encounterId ?? parsed.encounterId ?? null,
						kind: order.kind ?? "general",
						order_id: order.orderId ?? null,
						patient_id: order.patientId,
						status: "open",
						title: order.title,
					})
					.returning(),
			);
			if (row) {
				mirrored.push({
					dueAt: order.dueAt ?? null,
					encounterId: row.encounter_id,
					healthcareTaskId: row.id,
					kind: row.kind,
					orderId: row.order_id,
					patientId: row.patient_id,
					status: row.status,
					title: row.title,
					version: NURSING_ORDER_MIRROR_VERSION,
				});
			}
		}
		// oxlint-enable eslint/no-await-in-loop
		const at = new Date().toISOString();
		await ctx.step.run("audit-and-notify", async () => {
			await ctx.audit.write({
				action: AUDIT_ACTION.CREATED,
				crudAction: "create",
				entityId: `${mirrored.length}`,
				entityType: AUDIT_ENTITY_TYPE.NURSING,
				newState: { mirrored: mirrored.length },
			});
			await ctx.pubsub.publish(NURSING_EVENTS.CREATED, {
				actorId: ctx.actorId,
				at,
				branchId,
				data: {
					mirrored,
				},
				id: `${mirrored.length}`,
			});
		});
		return mirrored.map((entry) => ({
			id: entry.healthcareTaskId,
			patientId: entry.patientId,
			status: entry.status,
			title: entry.title,
		}));
	});
