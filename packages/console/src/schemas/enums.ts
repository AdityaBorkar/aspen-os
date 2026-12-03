import { z } from "zod";

import { TENANT_STATUS } from "#/utils/constants";

export const TenantStatusSchema = z.enum(Object.values(TENANT_STATUS));
export { TENANT_STATUS };
