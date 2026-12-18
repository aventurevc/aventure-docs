// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { BillingPlanTypeSchema } from "./plan-type.js";
/**
 * Optional checkout-only multi-month introductory pricing offered as an alternative to a free trial on an account's first purchase.
 *
 * @openapiSchema BillingCheckoutIntroCatalog
 * @contractShape billing.checkout-intro-catalog
 * @contractRole canonical
 */
export const BillingCheckoutIntroCatalogSchema = z.object({
    /** Number of monthly billing periods billed at unitAmount before renewing at the plan's regular price. */
    durationMonths: z.int(),
    plan: BillingPlanTypeSchema,
    /** Discounted monthly charge in minor units (USD cents, e.g. 2900 for $29). */
    unitAmount: z.number().int(),
});
