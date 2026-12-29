// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { BillingAdditionalUsageFreeUnitsSchema } from "./additional-usage-free-units.js";
/**
 * An account's free API usage, separate from included plan units and charges.
 *
 * @openapiSchema BillingAdditionalUsageFreeQuota
 * @contractShape billing.additional-usage-free-quota
 * @contractRole canonical
 */
export const BillingAdditionalUsageFreeQuotaSchema = z.object({
    /** The combined daily limit for eligible searches and company and person usage. */
    dailyLimit: z.int(),
    /** Exact free grants so far in the current UTC month. */
    monthToDate: BillingAdditionalUsageFreeUnitsSchema,
    /** Unused shared units today; this is not an authorization to use them. */
    remaining: z.int(),
    /** When the shared free quota resets: the next UTC midnight. */
    resetAt: z.iso.datetime({ offset: true }),
    /** Exact free grants in the current UTC day. */
    today: BillingAdditionalUsageFreeUnitsSchema,
});
