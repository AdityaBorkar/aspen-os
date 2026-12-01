import { Workflow } from "@aspen-os/platform/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { department, employee } from "#/db-schemas";
import { fetchDepartmentById } from "#/workflows/utils";

const InputSchema = z.object({
	id: z.string().min(1, "id is required"),
});
export const deleteDepartment = Workflow.name("hr.config.department.delete")
	.input(InputSchema)
	.handler(async (input, ctx) => {
		const { id } = input;
		await fetchDepartmentById(ctx.db, id);
		const [children, activeEmployees] = await ctx.db.batch([
			ctx.db
				.select({ id: department.id })
				.from(department)
				.where(and(eq(department.parent_department, id), eq(department.is_active, true)))
				.limit(1),
			ctx.db
				.select({ id: employee.id })
				.from(employee)
				.where(and(eq(employee.department, id), eq(employee.status, "active")))
				.limit(1),
		]);
		if (children.length > 0) {
			throw new Error(`Department "${id}" has child departments and cannot be deleted.`);
		}
		if (activeEmployees.length > 0) {
			throw new Error(`Department "${id}" has active employees and cannot be deleted.`);
		}
		const [updated] = await ctx.db
			.update(department)
			.set({ is_active: false, updated_at: new Date() })
			.where(eq(department.id, id))
			.returning();
		return updated;
	});
