import { z } from "zod/v4";
/**
 * ONBOARDING_TRIAL is the 14-day trial offered once during web onboarding.
 *
 * @openapiSchema BillingCheckoutOffer
 * @contractShape billing.checkout-offer
 * @contractRole canonical
 */
export declare const BillingCheckoutOfferSchema: z.ZodEnum<{
    ONBOARDING_TRIAL: "ONBOARDING_TRIAL";
}>;
export type BillingCheckoutOffer = z.infer<typeof BillingCheckoutOfferSchema>;
