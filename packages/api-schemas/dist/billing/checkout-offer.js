// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * ONBOARDING_TRIAL is the 14-day trial offered once during web onboarding.
 *
 * @openapiSchema BillingCheckoutOffer
 * @endpoint POST /v1/billing/checkout-sessions
 * @usedBySchema BillingCheckoutMutationSchema
 * @contractShape billing.checkout-offer
 * @contractRole canonical
 */
export const BillingCheckoutOfferSchema = z.enum(["ONBOARDING_TRIAL"]);
//# sourceMappingURL=checkout-offer.js.map