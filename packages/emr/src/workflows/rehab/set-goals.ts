import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { healthcareRehabGoal } from "#/db-schemas/rehab";
import { REHAB_EVENTS } from "#/pubsub";
import { CreateRehabGoalPlanSchema } from "#/schemas/rehab";
import { AUDIT_ACTION, AUDIT_ENTITY_TYPE } from "#/utils/constants";
import { fetchRehabEpisodeStep } from "#/workflow-steps/fetch-rehab-episode";

const SetGoalsInputSchema = z.object({ input: CreateRehabGoalPlanSchema });
export const setGoals = Workflow.name("emr.rehab.set-goals")
	.input(SetGoalsInputSchema)
	.handler(async ({ input }, ctx) => {
		const parsed = z.parse(CreateRehabGoalPlanSchema, input);
		const branchId = parsed.branchId ?? "main";
		const actorId = ctx.actorId ?? "system";
		const episode = await ctx.step.run(fetchRehabEpisodeStep, {
			id: parsed.episodeId,
		});
		if (episode.status !== "Active") {
			throw new Error("Rehab episode is discharged; open a new episode for further care");
		}
		if (episode.patient_id !== parsed.patientId) {
			throw new Error("Patient does not match the rehab episode; check the selected patient");
		}
		const rows = await ctx.step.run("insert-rehab-goals", async () =>
			ctx.db
				.insert(healthcareRehabGoal)
				.values(
					parsed.goals.map((goal) => ({
						branch_id: branchId,
						created_by: actorId,
						episode_id: parsed.episodeId,
						goal: goal.goal,
						patient_id: parsed.patientId,
						payload: {
							linkedScale: goal.linkedScale ?? null,
							measure: goal.measure ?? null,
							term: goal.term ?? null,
						},
						status: goal.status,
						target_date: goal.targetDate ?? null,
					})),
				)
				.returning(),
		);
		await ctx.step.run("audit-and-notify", async () => {
			await ctx.audit.write({
				action: AUDIT_ACTION.CREATED,
				crudAction: "create",
				entityId: parsed.episodeId,
				entityType: AUDIT_ENTITY_TYPE.REHAB,
				newState: {
					episodeId: parsed.episodeId,
					goalCount: rows.length,
					patientId: parsed.patientId,
				},
			});
			await ctx.pubsub.publish(REHAB_EVENTS.CREATED, {
				actorId,
				at: new Date().toISOString(),
				branchId,
				id: parsed.episodeId,
			});
		});
		return {
			branchId,
			episodeId: parsed.episodeId,
			goals: rows.map((row) => ({
				goal: row.goal,
				id: row.id,
				linkedScale: z.safeParse(z.string(), row.payload.linkedScale).data ?? null,
				measure: z.safeParse(z.string(), row.payload.measure).data ?? null,
				status: row.status,
				targetDate: row.target_date,
				term: z.safeParse(z.string(), row.payload.term).data ?? null,
			})),
			patientId: parsed.patientId,
		};
	});
