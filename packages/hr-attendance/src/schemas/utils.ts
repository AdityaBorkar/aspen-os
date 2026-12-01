import { z } from "zod";

export { NameSchema } from "@aspen-os/platform/server";
export const EmployeeIdSchema = z
	.string()
	.min(1, "Employee ID is required")
	.max(50, "Must be at most 50 characters");
export const EmailSchema = z.string().max(255, "Must be at most 255 characters");
export const PhoneSchema = z.string().max(20, "Must be at most 20 characters");
export const OptionalStringSchema = z.optional(z.nullable(z.string()));
export const DateStringSchema = z.string().min(1, "Date is required");
export const OptionalDateStringSchema = z.optional(z.string());
