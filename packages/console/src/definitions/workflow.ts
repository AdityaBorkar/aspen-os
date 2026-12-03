import { createWorkflow } from "@aspen-os/platform/server";

import type { defs } from "./index.ts";

export const Workflow = createWorkflow<typeof defs>();
