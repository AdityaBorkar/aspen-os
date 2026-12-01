import { NOTE_TYPE } from "@aspen-os/foundation";
import { z } from "zod";

import { NOTES_ACCESS } from "#/utils/constants";

export const NotesAccessSchema = z.enum(Object.values(NOTES_ACCESS));
export const NoteTypeSchema = z.enum(Object.values(NOTE_TYPE));
export { NOTES_ACCESS } from "#/utils/constants";
export { NOTE_TYPE } from "@aspen-os/foundation";
