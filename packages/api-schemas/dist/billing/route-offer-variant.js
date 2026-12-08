// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { BillingPlanTypeSchema } from "./plan-type.js";
const BillingRouteOfferVariantSchemaDefinition = z.object({
    defaultPlan: BillingPlanTypeSchema.nullish(),
    key: z.string(),
    plan: z.array(BillingPlanTypeSchema),
    trialDays: z.int().nullish(),
});
/**
 * Named pricing experiment variant bound to a marketing route.
 *
 * @openapiSchema BillingRouteOfferVariant
 * @endpoint GET /v1/billing/plans
 * @usedBySchema BillingRouteOfferSchema
 * @contractShape billing.route-offer-variant
 * @contractRole canonical
 */
export const BillingRouteOfferVariantSchema = BillingRouteOfferVariantSchemaDefinition;
//# sourceMappingURL=route-offer-variant.js.map