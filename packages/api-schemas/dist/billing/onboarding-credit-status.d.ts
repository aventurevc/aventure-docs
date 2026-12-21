import { z } from "zod/v4";
/**
 * Server-confirmed progress of the one-time promotional credit award.
 *
 * @openapiSchema BillingOnboardingCreditStatus
 * @contractShape billing.onboarding-credit-status
 * @contractRole canonical
 */
export declare const BillingOnboardingCreditStatusSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ALREADY_REDEEMED: "ALREADY_REDEEMED";
    CARD_REQUIRED: "CARD_REQUIRED";
    CONNECTION_REQUIRED: "CONNECTION_REQUIRED";
    ELIGIBLE: "ELIGIBLE";
    GRANTED: "GRANTED";
    INELIGIBLE: "INELIGIBLE";
    PENDING: "PENDING";
    PHONE_REQUIRED: "PHONE_REQUIRED";
}>, z.ZodString]> & {
    enum: {
        ALREADY_REDEEMED: "ALREADY_REDEEMED";
        CARD_REQUIRED: "CARD_REQUIRED";
        CONNECTION_REQUIRED: "CONNECTION_REQUIRED";
        ELIGIBLE: "ELIGIBLE";
        GRANTED: "GRANTED";
        INELIGIBLE: "INELIGIBLE";
        PENDING: "PENDING";
        PHONE_REQUIRED: "PHONE_REQUIRED";
    };
};
export type BillingOnboardingCreditStatus = z.infer<typeof BillingOnboardingCreditStatusSchema>;
