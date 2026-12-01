import { z } from "zod";

import { EmployeeStatusSchema, GenderSchema, SkillProficiencySchema } from "#/schemas/enums";
import { EmployeeIdSchema, NameSchema } from "#/schemas/utils";
// Employee
export const CreateEmployeeSchema = z.object({
	bankAccountNumber: z.optional(z.nullable(z.string())),
	bankBranch: z.optional(z.nullable(z.string())),
	bankName: z.optional(z.nullable(z.string())),
	bloodGroup: z.optional(z.nullable(z.string())),
	branch: z.optional(z.nullable(z.string())),
	city: z.optional(z.nullable(z.string())),
	company: z.string().min(1, "Company is required"),
	country: z.optional(z.nullable(z.string())),
	currentAddress: z.optional(z.nullable(z.string())),
	dateOfBirth: z.optional(z.string()),
	dateOfJoining: z.string().min(1, "Date of joining is required"),
	dateOfLeaving: z.optional(z.string()),
	department: z.string().min(1, "Department is required"),
	email: z.optional(z.nullable(z.string())),
	emergencyContactName: z.optional(z.nullable(z.string())),
	emergencyContactPhone: z.optional(z.nullable(z.string())),
	emergencyContactRelation: z.optional(z.nullable(z.string())),
	employeeId: EmployeeIdSchema,
	firstName: NameSchema,
	gender: z.optional(GenderSchema),
	holidayList: z.optional(z.nullable(z.string())),
	ifscCode: z.optional(z.nullable(z.string())),
	image: z.optional(z.nullable(z.string())),
	lastName: NameSchema,
	maritalStatus: z.optional(z.nullable(z.string())),
	metadata: z.optional(z.nullable(z.object({}))),
	middleName: z.optional(z.nullable(z.string())),
	permanentAddress: z.optional(z.nullable(z.string())),
	personalEmail: z.optional(z.nullable(z.string())),
	personalPhone: z.optional(z.nullable(z.string())),
	phone: z.optional(z.nullable(z.string())),
	postalCode: z.optional(z.nullable(z.string())),
	reportsTo: z.optional(z.nullable(z.string())),
	salaryStructureAssignment: z.optional(z.nullable(z.string())),
	socialSecurityNumber: z.optional(z.nullable(z.string())),
	state: z.optional(z.nullable(z.string())),
	taxId: z.optional(z.nullable(z.string())),
	workEmail: z.optional(z.nullable(z.string())),
	workPhone: z.optional(z.nullable(z.string())),
});
export type CreateEmployeeInput = z.infer<typeof CreateEmployeeSchema>;
export const UpdateEmployeeSchema = z.object({
	...CreateEmployeeSchema.partial().shape,
	status: z.optional(EmployeeStatusSchema),
});
export type UpdateEmployeeInput = z.infer<typeof UpdateEmployeeSchema>;
export const EmployeeFiltersSchema = z.object({
	...CreateEmployeeSchema.pick({
		branch: true,
		company: true,
		department: true,
		reportsTo: true,
	}).partial().shape,
	status: z.optional(EmployeeStatusSchema),
});
export type EmployeeFilters = z.infer<typeof EmployeeFiltersSchema>;
// Employee Group
export const CreateEmployeeGroupSchema = z.object({
	description: z.optional(z.nullable(z.string())),
	name: NameSchema,
});
export type CreateEmployeeGroupInput = z.infer<typeof CreateEmployeeGroupSchema>;
export const UpdateEmployeeGroupSchema = z.object({
	...CreateEmployeeGroupSchema.partial().shape,
	isActive: z.optional(z.boolean()),
});
export type UpdateEmployeeGroupInput = z.infer<typeof UpdateEmployeeGroupSchema>;
// Employee Group Member
export const AddGroupMemberSchema = z.object({
	employeeId: z.string().min(1, "Employee ID is required"),
	groupId: z.string().min(1, "Group ID is required"),
});
export type AddGroupMemberInput = z.infer<typeof AddGroupMemberSchema>;
// Employee Skill Map
export const CreateSkillMapSchema = z.object({
	assessedBy: z.optional(z.nullable(z.string())),
	assessmentDate: z.optional(z.string()),
	certificationDate: z.optional(z.string()),
	certificationName: z.optional(z.nullable(z.string())),
	employeeId: z.string().min(1, "Employee ID is required"),
	expiryDate: z.optional(z.string()),
	notes: z.optional(z.nullable(z.string())),
	proficiency: SkillProficiencySchema,
	skill: z.string().min(1, "Skill is required"),
});
export type CreateSkillMapInput = z.infer<typeof CreateSkillMapSchema>;
export const UpdateSkillMapSchema = CreateSkillMapSchema.omit({ employeeId: true }).partial();
export type UpdateSkillMapInput = z.infer<typeof UpdateSkillMapSchema>;
