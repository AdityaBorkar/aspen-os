import { z } from "zod";

export const IdSchema = z.string().min(1, "id is required");
export const WithIdSchema = z.string().min(1, "id is required");
export const NameSchema = z.string().min(1, "Name is required");
export const MoneySchema = z.number();
export const PositiveMoneySchema = z.number();
export const QuantitySchema = z.number();
export const PaginationSchema = {
	limit: z.optional(z.number().int().min(1)),
	offset: z.optional(z.number().int().min(0)),
};
