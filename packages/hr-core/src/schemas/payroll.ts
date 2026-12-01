import { z } from "zod";

export const ExportPayrollSchema = z.object({
	branch: z.optional(z.string()),
	company: z.optional(z.string()),
	department: z.optional(z.string()),
	employeeId: z.optional(z.string().min(1, "Employee ID is required")),
	leavePeriod: z.optional(z.string()),
	month: z.string().min(1, "Month is required"),
});
export type ExportPayrollInput = z.infer<typeof ExportPayrollSchema>;
