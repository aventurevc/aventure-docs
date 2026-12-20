// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ResearchAllowanceTypeSchema } from "../research/allowance-type.js";
const BillingCatalogAllowanceSchemaDefinition = z.object({
    /** Cap per period; 0 withholds the allowance and absent means uncapped. */
    limit: z.int().nullish(),
    /** UTC calendar period for the cap; defaults to MONTH. */
    period: z.enum(["DAY", "MONTH"]).optional(),
    type: ResearchAllowanceTypeSchema,
});
/**
 * A tier's cap for one metered allowance.
 *
 * @openapiSchema BillingCatalogAllowance
 * @contractShape billing.catalog-allowance
 * @contractRole canonical
 */
export const BillingCatalogAllowanceSchema = BillingCatalogAllowanceSchemaDefinition;
