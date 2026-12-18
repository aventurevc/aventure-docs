// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AcquisitionAttributionSchema } from "../acquisition/attribution.js";
import { BillingCheckoutOfferSchema } from "./checkout-offer.js";
import { BillingCheckoutUiModeSchema } from "./checkout-ui-mode.js";
import { BillingPlanTypeSchema } from "./plan-type.js";
const BillingCheckoutMutationSchemaDefinition = z.object({
    /** Optional first-party paid and organic acquisition attribution captured on the visitor's session. */
    attribution: AcquisitionAttributionSchema.nullish(),
    /** The offer this Checkout carries; plain when omitted. ONBOARDING_TRIAL starts the onboarding trial an account sees once during web onboarding; the billing catalog's onboardingTrial.trialDays sets its length. It needs an AI Plus plan, the account's first purchase, and an enrolled account whose trial offer is unseen; otherwise the answer is 409 billing_checkout_offer_unavailable. */
    offer: BillingCheckoutOfferSchema.nullish(),
    /** Optional BillingPlanCatalog routeOffer variant key paired with the landing page where Checkout started. */
    offerVariantKey: z.string().max(64).nullish(),
    /** Paid plan to start through Checkout */
    plan: BillingPlanTypeSchema,
    /** Number of licensed seats for this subscription (1 to 500); defaults to 1. */
    seatCount: z.int().min(1).max(500).nullish(),
    /** How the caller presents Checkout; HOSTED_PAGE when omitted */
    uiMode: BillingCheckoutUiModeSchema.optional(),
});
/**
 * Caller-selected plan and Checkout presentation for server-owned Checkout creation.
 *
 * @openapiSchema BillingCheckoutMutation
 * @contractShape billing.checkout-mutation
 * @contractRole canonical
 */
export const BillingCheckoutMutationSchema = BillingCheckoutMutationSchemaDefinition;
