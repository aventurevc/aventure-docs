// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { BillingLocalizedAllowanceLabelSchema } from "./localized-allowance-label.js";
import { ResearchAllowanceTypeSchema } from "../research/allowance-type.js";
const BillingCatalogAllowanceSchemaDefinition = z.object({
    /** Cap per period; 0 withholds the allowance and absent means uncapped. */
    limit: z.int().nullish(),
    /** Configured titles for this allowance, independent of the request language; omitted when none are configured. English is the only supported language today. Titles say what is counted, not how often; render the period separately. Match canonical tags without regard to case: try the exact requested locale, then its bare language, then bare English (en), then the client's own title. A regional English title such as en-US is only an exact match, not a general fallback. Ignore unrecognized tags. Array order has no meaning. */
    localizedLabel: z.array(BillingLocalizedAllowanceLabelSchema).min(1).max(8).nullish(),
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
