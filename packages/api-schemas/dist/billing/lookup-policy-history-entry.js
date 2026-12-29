// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { BillingPaidLookupPolicySchema } from "./paid-lookup-policy.js";
const BillingLookupPolicyHistoryEntrySchemaDefinition = z.object({
    /** When the lookup limits took effect, in UTC. */
    effectiveAt: z.iso.datetime({ offset: true }),
    /** Lookup limits after activation. Absent if this restored legacy limits. */
    lookupPolicy: BillingPaidLookupPolicySchema.nullish(),
});
/**
 * One recorded activation that changed the published lookup limits.
 *
 * @openapiSchema BillingLookupPolicyHistoryEntry
 * @contractShape billing.lookup-policy-history-entry
 * @contractRole canonical
 */
export const BillingLookupPolicyHistoryEntrySchema = BillingLookupPolicyHistoryEntrySchemaDefinition;
