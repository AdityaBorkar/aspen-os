import { createWorkflow } from "@aspen-os/platform/server";

import type { defs } from "../defs.ts";

/**
 * Defs-bound workflow factory for this module: `ctx` is typed from
 * `defs.db` schemas and `.auth()` completes `resource` from
 * `defs.auth.acl` keys (with per-resource `action` completion).
 * Import `Workflow` from here — not from `@aspen-os/platform/server` — in
 * this module's workflows (migrate one-by-one).
 */
export const Workflow = createWorkflow<typeof defs>();
