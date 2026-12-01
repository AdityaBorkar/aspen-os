import { z } from "zod";

import {
	COMPRESSION_MODE,
	ENTITY_TYPE,
	FIELD_TYPE,
	FILE_STATUS,
	GRANTEE_TYPE,
	PUBLIC_LINK_PERMISSION,
	SHARE_PERMISSION,
} from "#/utils/constants";

export const FileStatusSchema = z.enum(Object.values(FILE_STATUS));
export const EntityTypeSchema = z.enum(Object.values(ENTITY_TYPE));
export const GranteeTypeSchema = z.enum(Object.values(GRANTEE_TYPE));
export const SharePermissionSchema = z.enum(Object.values(SHARE_PERMISSION));
export const PublicLinkPermissionSchema = z.enum(Object.values(PUBLIC_LINK_PERMISSION));
export const CompressionModeSchema = z.enum(Object.values(COMPRESSION_MODE));
export const FieldTypeSchema = z.enum(Object.values(FIELD_TYPE));
export {
	COMPRESSION_MODE,
	ENTITY_TYPE,
	FIELD_TYPE,
	FILE_STATUS,
	GRANTEE_TYPE,
	PUBLIC_LINK_PERMISSION,
	SHARE_PERMISSION,
};
