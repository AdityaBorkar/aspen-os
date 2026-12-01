import { NOTE_TYPE } from "@aspen-os/foundation";
import { pgEnum } from "drizzle-orm/pg-core";

import { NOTES_ACCESS } from "#/utils/constants";

export const notesAccessEnum = pgEnum("notes_access", [NOTES_ACCESS.PERSONAL, NOTES_ACCESS.GLOBAL]);

export const notesNoteTypeEnum = pgEnum("notes_note_type", [
	NOTE_TYPE.GENERAL,
	NOTE_TYPE.CALL,
	NOTE_TYPE.EMAIL,
	NOTE_TYPE.MEETING,
	NOTE_TYPE.CONTRACT_RENEWAL,
	NOTE_TYPE.ISSUE,
]);
