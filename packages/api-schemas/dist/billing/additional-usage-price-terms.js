// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { BillingCatalogAdditionalUsageSchema } from "./catalog-additional-usage.js";
const BillingAdditionalUsagePriceTermsSchemaDefinition = z.object({
    meter: z.array(BillingCatalogAdditionalUsageSchema),
});
/**
 * Prices per unit of additional usage in US cents.
 *
 * @openapiSchema BillingAdditionalUsagePriceTerms
 * @contractShape billing.additional-usage-price-terms
 * @contractRole canonical
 */
export const BillingAdditionalUsagePriceTermsSchema = BillingAdditionalUsagePriceTermsSchemaDefinition;
