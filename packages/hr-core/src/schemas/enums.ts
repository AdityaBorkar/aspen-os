import { z } from "zod";

export const EmployeeStatusSchema = z.enum({
	active: "active",
	inactive: "inactive",
	left: "left",
	suspended: "suspended",
});
export const GenderSchema = z.enum({
	female: "female",
	male: "male",
	other: "other",
	prefer_not_to_say: "prefer_not_to_say",
});
export const SeparationStatusSchema = z.enum({
	cancelled: "cancelled",
	completed: "completed",
	in_progress: "in_progress",
	pending: "pending",
});
export const PromotionStatusSchema = z.enum({
	approved: "approved",
	completed: "completed",
	pending: "pending",
	rejected: "rejected",
});
export const TransferStatusSchema = z.enum({
	approved: "approved",
	completed: "completed",
	pending: "pending",
	rejected: "rejected",
});
export const OnboardingStatusSchema = z.enum({
	cancelled: "cancelled",
	completed: "completed",
	in_progress: "in_progress",
	pending: "pending",
});
export const SkillProficiencySchema = z.enum({
	advanced: "advanced",
	beginner: "beginner",
	expert: "expert",
	intermediate: "intermediate",
});
export const AccessLevelSchema = z.enum({
	full: "full",
	manage: "manage",
	read_only: "read_only",
});
export const PermissionActionSchema = z.enum({
	approve: "approve",
	archive: "archive",
	create: "create",
	delete: "delete",
	manage: "manage",
	publish: "publish",
	reject: "reject",
	update: "update",
	view: "view",
});
