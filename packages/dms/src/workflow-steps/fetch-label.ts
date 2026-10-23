import { masterLabel } from "@aspen-os/masters";

import { makeFetchStep } from "#/workflow-steps/fetch-entity";

export const fetchLabelStep = makeFetchStep("dms-fetch-label", masterLabel, "Label");
