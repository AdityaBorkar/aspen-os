import { z } from "zod";

import {
	ATTENDEE_STATUS,
	ATTENDEE_TYPE,
	CALENDAR_AUDIENCE,
	EVENT_STATUS,
	RECURRENCE_FREQUENCY,
	REMINDER_CHANNEL,
	REMINDER_INTERVAL,
	REMINDER_TARGET,
	REMINDER_TYPE,
	WEEKDAY,
} from "#/utils/constants";

export const CalendarAudienceTypeSchema = z.enum(Object.values(CALENDAR_AUDIENCE));
export const EventStatusSchema = z.enum(Object.values(EVENT_STATUS));
export const RecurrenceFrequencySchema = z.enum(Object.values(RECURRENCE_FREQUENCY));
export const ReminderTargetSchema = z.enum(Object.values(REMINDER_TARGET));
export const ReminderTypeSchema = z.enum(Object.values(REMINDER_TYPE));
export const ReminderChannelSchema = z.enum(Object.values(REMINDER_CHANNEL));
export const ReminderIntervalSchema = z.enum(Object.values(REMINDER_INTERVAL));
export const AttendeeTypeSchema = z.enum(Object.values(ATTENDEE_TYPE));
export const AttendeeStatusSchema = z.enum(Object.values(ATTENDEE_STATUS));
export const WeekdaySchema = z.enum(Object.values(WEEKDAY));
