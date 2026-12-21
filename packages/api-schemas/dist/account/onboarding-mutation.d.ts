import { z } from "zod/v4";
declare const AccountOnboardingMutationSchemaDefinition: z.ZodObject<{
    action: z.ZodEnum<{
        COMPLETE_CONNECT_OFFER: "COMPLETE_CONNECT_OFFER";
        FINISH_SEARCH: "FINISH_SEARCH";
        KEEP_COMPANY: "KEEP_COMPANY";
        SKIP_COMPANY: "SKIP_COMPANY";
        SKIP_CONNECT_OFFER: "SKIP_CONNECT_OFFER";
        SKIP_TRIAL_OFFER: "SKIP_TRIAL_OFFER";
    }>;
}, z.core.$strip>;
type AccountOnboardingMutationDefinition = z.infer<typeof AccountOnboardingMutationSchemaDefinition>;
export interface AccountOnboardingMutationSchemaInput extends z.input<typeof AccountOnboardingMutationSchemaDefinition> {
}
/**
 * The transition to apply to the caller's onboarding progress.
 *
 * @openapiSchema AccountOnboardingMutation
 * @contractShape account.onboarding-mutation
 * @contractRole canonical
 */
export declare const AccountOnboardingMutationSchema: z.ZodType<AccountOnboardingMutationDefinition, AccountOnboardingMutationSchemaInput>;
export type AccountOnboardingMutation = z.infer<typeof AccountOnboardingMutationSchema>;
export {};
