// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const BillingAdditionalUsageFreeUnitsSchemaDefinition = z.object({
    company: z.number().int(),
    person: z.number().int(),
    search: z.number().int(),
    total: z.number().int(),
});
/**
 * Free units granted by category.
 *
 * @openapiSchema BillingAdditionalUsageFreeUnits
 * @contractShape billing.additional-usage-free-units
 * @contractRole canonical
 */
export const BillingAdditionalUsageFreeUnitsSchema = BillingAdditionalUsageFreeUnitsSchemaDefinition;
