// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { BillingAdditionalUsageTypeSchema } from "./additional-usage-type.js";
const BillingAdditionalUsageMeterSchemaDefinition = z.object({
    /** Price of those units in cents. */
    amountCents: z.number(),
    quantity: z.int(),
    type: BillingAdditionalUsageTypeSchema,
});
/**
 * One meter's Pay as You Go Usage this UTC month.
 *
 * @openapiSchema BillingAdditionalUsageMeter
 * @contractShape billing.additional-usage-meter
 * @contractRole canonical
 */
export const BillingAdditionalUsageMeterSchema = BillingAdditionalUsageMeterSchemaDefinition;
