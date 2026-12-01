import { z } from "zod";

import {
	AUTOMATION_TRIGGER,
	PROJECT_MEMBER_ROLE,
	PROJECT_STATUS,
	STATUS_CATEGORY,
	TASK_LINK_TYPE,
	TASK_PRIORITY,
} from "#/utils/constants";

export const TaskPrioritySchema = z.enum(Object.values(TASK_PRIORITY));
export const TaskLinkTypeSchema = z.enum(Object.values(TASK_LINK_TYPE));
export const ProjectStatusSchema = z.enum(Object.values(PROJECT_STATUS));
export const ProjectMemberRoleSchema = z.enum(Object.values(PROJECT_MEMBER_ROLE));
export const StatusCategorySchema = z.enum(Object.values(STATUS_CATEGORY));
export const AutomationTriggerSchema = z.enum(Object.values(AUTOMATION_TRIGGER));
