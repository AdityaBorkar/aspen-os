import { IdSchema as PlatformIdSchema } from "@aspen-os/platform/server";
import { z } from "zod";

export {
	EmailSchema,
	HexColorSchema,
	IdSchema,
	NameSchema,
	WithIdSchema,
} from "@aspen-os/platform/server";
export const WarehouseNameSchema = z
	.string()
	.min(1, "Warehouse name is required")
	.max(255, "Must be at most 255 characters");
export const QuantitySchema = z
	.number()
	.refine((value) => Number.isFinite(value), "Must be a finite number");
export const PositiveQuantitySchema = z
	.number()
	.refine((value) => Number.isFinite(value) && value > 0, "Must be greater than zero");
export const DateStringSchema = z
	.string()
	.min(1, "Date is required")
	.refine((value) => !Number.isNaN(Date.parse(value)), "Must be a valid date");
export const PaginationSchema = z.object({
	limit: z.optional(z.number().int("Must be an integer")).default(50),
	offset: z.optional(z.number().int("Must be an integer")).default(0),
});
export type PaginationInput = z.infer<typeof PaginationSchema>;
export const SerialNosSchema = z
	.optional(z.array(z.string().min(1, "Serial number is required")))
	.default([]);
export const DocActionSchema = z.object({
	actorRole: z.optional(z.nullable(z.string())),
	id: PlatformIdSchema,
});
