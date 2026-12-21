import { z } from "zod/v4";
/**
 * The onboarding step an enrolled account reaches next
 *
 * @openapiSchema AccountOnboardingStep
 * @contractShape account.onboarding-step
 * @contractRole canonical
 */
export declare const AccountOnboardingStepSchema: z.ZodUnion<readonly [z.ZodEnum<{
    COMPANY: "COMPANY";
    COMPLETE: "COMPLETE";
    FIRST_SEARCH: "FIRST_SEARCH";
}>, z.ZodString]> & {
    enum: {
        COMPANY: "COMPANY";
        COMPLETE: "COMPLETE";
        FIRST_SEARCH: "FIRST_SEARCH";
    };
};
export type AccountOnboardingStep = z.infer<typeof AccountOnboardingStepSchema>;
