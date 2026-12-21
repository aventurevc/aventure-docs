import { z } from "zod/v4";
/**
 * Whether the optional connect-assistant onboarding step is unseen, skipped, or completed
 *
 * @openapiSchema AccountOnboardingConnectOffer
 * @contractShape account.onboarding-connect-offer
 * @contractRole canonical
 */
export declare const AccountOnboardingConnectOfferSchema: z.ZodUnion<readonly [z.ZodEnum<{
    COMPLETED: "COMPLETED";
    SKIPPED: "SKIPPED";
    UNSEEN: "UNSEEN";
}>, z.ZodString]> & {
    enum: {
        COMPLETED: "COMPLETED";
        SKIPPED: "SKIPPED";
        UNSEEN: "UNSEEN";
    };
};
export type AccountOnboardingConnectOffer = z.infer<typeof AccountOnboardingConnectOfferSchema>;
