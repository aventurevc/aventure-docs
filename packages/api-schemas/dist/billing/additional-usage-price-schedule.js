// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { BillingAdditionalUsagePriceTermsSchema } from "./additional-usage-price-terms.js";
/**
 * The unit rates that apply to the signed-in account.
 *
 * @openapiSchema BillingAdditionalUsagePriceSchedule
 * @contractShape billing.additional-usage-price-schedule
 * @contractRole canonical
 */
export const BillingAdditionalUsagePriceScheduleSchema = z.object({
    /** The rates for this account, which can differ from published prices. */
    applicable: BillingAdditionalUsagePriceTermsSchema,
});
