import { z } from "zod/v4";
/**
 * ONBOARDING_TRIAL is the trial offered once during web onboarding; the billing catalog sets its length.
 *
 * @openapiSchema BillingCheckoutOffer
 * @contractShape billing.checkout-offer
 * @contractRole canonical
 */
export declare const BillingCheckoutOfferSchema: z.ZodEnum<{
    ONBOARDING_TRIAL: "ONBOARDING_TRIAL";
}>;
export type BillingCheckoutOffer = z.infer<typeof BillingCheckoutOfferSchema>;
