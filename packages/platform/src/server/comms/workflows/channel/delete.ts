import { and, eq, inArray } from "drizzle-orm";
import { object } from "valibot";

import { commsChannel, commsMessage } from "#/server/comms/db-schemas";
import { DeleteChannelSchema } from "#/server/comms/schemas/channel";
import { AUDIT_ACTION, AUDIT_ENTITY_TYPE } from "#/server/comms/utils/constants";
import { auditAndPublish } from "#/server/comms/workflow-steps/audit";
import { fetchChannelStep } from "#/server/comms/workflow-steps/fetch-channel";
import type { KvStoreUnit } from "#/server/kv-store";
import { Workflow } from "#/server/workflows";

const DeleteInputSchema = object({ input: DeleteChannelSchema });

export function deleteChannel(kvStore: KvStoreUnit) {
	return Workflow.name("comms.channel.delete")
		.input(DeleteInputSchema)
		.handler(async ({ input }, ctx) => {
			const current = await ctx.step.run(fetchChannelStep, { id: input.id });

			const inFlight = await ctx.db
				.select({ id: commsMessage.id })
				.from(commsMessage)
				.where(
					and(
						eq(commsMessage.channel_id, input.id),
						inArray(commsMessage.status, ["queued", "sending"]),
					),
				)
				.limit(1);

			if (inFlight.length > 0) {
				throw new Error(
					`Channel "${input.id}" cannot be deleted while delivery messages are in flight.`,
				);
			}

			await ctx.db
				.update(commsMessage)
				.set({ channel_id: null })
				.where(eq(commsMessage.channel_id, input.id));

			await ctx.db.delete(commsChannel).where(eq(commsChannel.id, input.id));

			if (current.source === "tenant") {
				const { credential_ref } = current;
				if (credential_ref) {
					await ctx.step.run("delete-credential", () => kvStore.del(credential_ref));
				}
			}

			await auditAndPublish(ctx, {
				action: AUDIT_ACTION.DELETED,
				crudAction: "delete",
				entityId: current.id,
				entityType: AUDIT_ENTITY_TYPE.CHANNEL,
				metadata: { name: current.name, type: current.type },
			});

			return { removed: true };
		});
}
