import { z } from "zod/v4";
/**
 * The onboarding transition to apply
 *
 * @openapiSchema AccountOnboardingAction
 * @contractShape account.onboarding-action
 * @contractRole canonical
 */
export declare const AccountOnboardingActionSchema: z.ZodEnum<{
    COMPLETE_CONNECT_OFFER: "COMPLETE_CONNECT_OFFER";
    FINISH_SEARCH: "FINISH_SEARCH";
    KEEP_COMPANY: "KEEP_COMPANY";
    SKIP_COMPANY: "SKIP_COMPANY";
    SKIP_CONNECT_OFFER: "SKIP_CONNECT_OFFER";
    SKIP_TRIAL_OFFER: "SKIP_TRIAL_OFFER";
}>;
export type AccountOnboardingAction = z.infer<typeof AccountOnboardingActionSchema>;
