import { NOTE_TYPE } from "@aspen-os/foundation";
import { picklist } from "valibot";

import { NOTES_ACCESS } from "#/utils/constants";

export const NotesAccessSchema = picklist(Object.values(NOTES_ACCESS));

export const NoteTypeSchema = picklist(Object.values(NOTE_TYPE));

export { NOTES_ACCESS } from "#/utils/constants";
export { NOTE_TYPE } from "@aspen-os/foundation";
