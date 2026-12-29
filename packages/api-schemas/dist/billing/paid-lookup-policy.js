// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Lookup and enrichment limits for Pro subscribers.
 *
 * @openapiSchema BillingPaidLookupPolicy
 * @contractShape billing.paid-lookup-policy
 * @contractRole canonical
 */
export const BillingPaidLookupPolicySchema = z.object({
    /** Maximum additional queued enrichments per UTC day. */
    extraQueuedEnrichmentsPerUtcDay: z.int().min(1).max(1000).nullish(),
    /** Maximum live enrichments per hour. */
    liveEnrichmentsPerHour: z.int().min(1).max(1000).nullish(),
    /** Maximum live enrichments per UTC day. */
    liveEnrichmentsPerUtcDay: z.int().min(1).max(1000).nullish(),
    /** One shared per-minute allowance for searches, company lookups, and people lookups. */
    sharedLookupsPerMinute: z.int().min(1).max(2147483646).nullish(),
});
