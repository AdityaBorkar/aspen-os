import { z } from "zod";

import {
	AUDIT_ACTION,
	AUDIT_ENTITY_TYPE,
	ROLES,
	SP_STATUS,
	TENANT_STATUS,
} from "#/utils/constants";

export const TenantStatusSchema = z.enum(Object.values(TENANT_STATUS));
export const SpStatusSchema = z.enum(Object.values(SP_STATUS));
export const AuditActionSchema = z.enum(Object.values(AUDIT_ACTION));
export const AuditEntityTypeSchema = z.enum(Object.values(AUDIT_ENTITY_TYPE));
export const RoleSchema = z.enum(Object.values(ROLES));
export { AUDIT_ACTION, AUDIT_ENTITY_TYPE, ROLES, SP_STATUS, TENANT_STATUS };
