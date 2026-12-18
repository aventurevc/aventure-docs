import { z } from "zod/v4";
/**
 * ONBOARDING_TRIAL is the trial offered once during web onboarding; the billing catalog sets its length. THREE_MONTH_INTRO applies the catalog's checkout-only multi-month introductory rate in place of a free trial on a first purchase.
 *
 * @openapiSchema BillingCheckoutOffer
 * @contractShape billing.checkout-offer
 * @contractRole canonical
 */
export declare const BillingCheckoutOfferSchema: z.ZodEnum<{
    ONBOARDING_TRIAL: "ONBOARDING_TRIAL";
    THREE_MONTH_INTRO: "THREE_MONTH_INTRO";
}>;
export type BillingCheckoutOffer = z.infer<typeof BillingCheckoutOfferSchema>;
