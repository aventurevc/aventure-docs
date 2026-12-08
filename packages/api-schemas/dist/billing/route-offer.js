// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { BillingPlanTypeSchema } from "./plan-type.js";
import { BillingRouteOfferVariantSchema } from "./route-offer-variant.js";
const BillingRouteOfferSchemaDefinition = z.object({
    defaultPlan: BillingPlanTypeSchema.nullish(),
    plan: z.array(BillingPlanTypeSchema),
    route: z.string(),
    variant: z.array(BillingRouteOfferVariantSchema),
});
/**
 * Maps a page route to its marketed plan codes and optional experiment variants.
 *
 * @openapiSchema BillingRouteOffer
 * @endpoint GET /v1/billing/plans
 * @usedBySchema BillingCatalogSchema
 * @contractShape billing.route-offer
 * @contractRole canonical
 */
export const BillingRouteOfferSchema = BillingRouteOfferSchemaDefinition;
//# sourceMappingURL=route-offer.js.map