import { z } from "zod/v4";
/**
 * Whether the one-time trial offer is unseen, skipped, or started
 *
 * @openapiSchema AccountOnboardingTrialOffer
 * @contractShape account.onboarding-trial-offer
 * @contractRole canonical
 */
export declare const AccountOnboardingTrialOfferSchema: z.ZodUnion<readonly [z.ZodEnum<{
    SKIPPED: "SKIPPED";
    STARTED: "STARTED";
    UNSEEN: "UNSEEN";
}>, z.ZodString]> & {
    enum: {
        SKIPPED: "SKIPPED";
        STARTED: "STARTED";
        UNSEEN: "UNSEEN";
    };
};
export type AccountOnboardingTrialOffer = z.infer<typeof AccountOnboardingTrialOfferSchema>;
