import { masterLabel } from "@aspen-os/foundation";

import { makeFetchStep } from "#/workflow-steps/fetch-entity";

export const fetchLabelStep = makeFetchStep("dms-fetch-label", masterLabel, "Label");
