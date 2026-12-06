// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { BillingCheckoutOfferSchema } from "./checkout-offer.js";
import { BillingCheckoutUiModeSchema } from "./checkout-ui-mode.js";
import { BillingPlanTypeSchema } from "./plan-type.js";
const BillingCheckoutMutationSchemaDefinition = z.object({
    /** The offer this Checkout carries; plain when omitted. ONBOARDING_TRIAL starts the 14-day trial an account sees once during web onboarding. It needs an AI Plus plan, the account's first purchase, and an enrolled account whose trial offer is unseen; otherwise the answer is 409 billing_checkout_offer_unavailable. */
    offer: BillingCheckoutOfferSchema.nullish(),
    /** AI Plus or AI Pro plan to start through Checkout */
    plan: BillingPlanTypeSchema,
    /** How the caller presents Checkout; HOSTED_PAGE when omitted */
    uiMode: BillingCheckoutUiModeSchema.optional(),
});
/**
 * Caller-selected plan and Checkout presentation for server-owned Checkout creation.
 *
 * @openapiSchema BillingCheckoutMutation
 * @endpoint POST /v1/billing/checkout-sessions
 * @contractShape billing.checkout-mutation
 * @contractRole canonical
 */
export const BillingCheckoutMutationSchema = BillingCheckoutMutationSchemaDefinition;
//# sourceMappingURL=checkout-mutation.js.map