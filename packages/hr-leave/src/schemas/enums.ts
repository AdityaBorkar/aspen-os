import { z } from "zod";

export const LeaveApplicationStatusSchema = z.enum({
	approved: "approved",
	cancelled: "cancelled",
	draft: "draft",
	pending: "pending",
	rejected: "rejected",
});
export const LeaveAllocationStatusSchema = z.enum({
	active: "active",
	cancelled: "cancelled",
	expired: "expired",
});
export const CompensatoryLeaveStatusSchema = z.enum({
	approved: "approved",
	pending: "pending",
	rejected: "rejected",
});
export const LeaveEncashmentStatusSchema = z.enum({
	approved: "approved",
	paid: "paid",
	pending: "pending",
	rejected: "rejected",
});
export const EarnedLeaveFrequencySchema = z.enum({
	half_yearly: "half_yearly",
	monthly: "monthly",
	quarterly: "quarterly",
	yearly: "yearly",
});
export const LeaveBlockListScopeSchema = z.enum({
	company: "company",
	department: "department",
});
export const HolidayTypeSchema = z.enum({
	company: "company",
	optional: "optional",
	public: "public",
	weekly_off: "weekly_off",
});
