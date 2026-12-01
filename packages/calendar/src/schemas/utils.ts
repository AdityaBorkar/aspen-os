import { z } from "zod";

export {
	EmailSchema,
	HexColorSchema,
	IdSchema,
	NameSchema,
	ScopeTypeSchema,
	WithIdSchema,
} from "@aspen-os/platform/server";
export const TimezoneSchema = z.string().min(1, "timezone is required");
