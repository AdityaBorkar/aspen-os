import { z } from "zod";

export { EmailSchema } from "@aspen-os/platform/server";

export const PasswordSchema = z.string().min(8, "Password must be at least 8 characters");
