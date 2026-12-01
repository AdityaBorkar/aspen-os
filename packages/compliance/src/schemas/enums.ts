import { z } from "zod";

import {
	AUDIT_ACTION,
	AUDIT_ENTITY_TYPE,
	COMPLIANCE_CATEGORY,
	EXPIRY_POLICY_CHANNEL,
	OBLIGATION_FREQUENCY,
	RENEWAL_FREQUENCY,
	VERIFICATION_STATUS,
} from "#/utils/constants";

export const ComplianceCategorySchema = z.enum(COMPLIANCE_CATEGORY);
export const VerificationStatusSchema = z.enum(VERIFICATION_STATUS);
export const RenewalFrequencySchema = z.enum(RENEWAL_FREQUENCY);
export const ObligationFrequencySchema = z.enum(OBLIGATION_FREQUENCY);
export const ExpiryPolicyChannelSchema = z.enum(EXPIRY_POLICY_CHANNEL);
export const AuditEntityTypeSchema = z.enum(AUDIT_ENTITY_TYPE);
export const AuditActionSchema = z.enum(AUDIT_ACTION);
