import { Workflow } from "@aspen-os/platform/server";
import { z } from "zod";

import { ResidentIdSchema } from "#/schemas/residents";
import { fetchResidentStep } from "#/workflow-steps/fetch-resident";

const GetResidentInputSchema = z.object({ input: ResidentIdSchema });
export const getResident = Workflow.name("inpatient.residents.get-resident")
	.input(GetResidentInputSchema)
	.handler(async ({ input }, ctx) => {
		const parsed = z.parse(ResidentIdSchema, input);
		const row = await ctx.step.run(fetchResidentStep, { id: parsed.id });
		const { payload } = row;
		return {
			address: row.address,
			advance: Number(row.advance),
			age: row.age,
			alerts: Array.isArray(payload.alerts) ? payload.alerts : [],
			bedId: row.bed_id,
			deliveries: Array.isArray(payload.deliveries) ? payload.deliveries : [],
			feedback: Array.isArray(payload.feedback) ? payload.feedback : [],
			history: z.safeParse(z.string(), payload.history).data ?? null,
			id: row.id,
			idNumber: z.safeParse(z.string(), payload.idNumber).data ?? null,
			name: row.name,
			nokName: row.nok_name,
			nokPhone: row.nok_phone,
			payerName: z.safeParse(z.string(), payload.payerName).data ?? null,
			payerPhone: z.safeParse(z.string(), payload.payerPhone).data ?? null,
			phone: row.phone,
			roomType: row.room_type,
			sex: row.sex,
			status: row.status,
			stayType: z.safeParse(z.string(), payload.stayType).data ?? "long-stay",
			uhid: row.uhid,
		};
	});
