import { z } from "zod/v4";
declare const AccountOnboardingSchemaDefinition: z.ZodObject<{
    completionPercent: z.ZodInt;
    connectOffer: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
        COMPLETED: "COMPLETED";
        SKIPPED: "SKIPPED";
        UNSEEN: "UNSEEN";
    }>, z.ZodString]> & {
        enum: {
            COMPLETED: "COMPLETED";
            SKIPPED: "SKIPPED";
            UNSEEN: "UNSEEN";
        };
    }>;
    nextStep: z.ZodUnion<readonly [z.ZodEnum<{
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
    trialOffer: z.ZodUnion<readonly [z.ZodEnum<{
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
}, z.core.$strip>;
type AccountOnboardingDefinition = z.infer<typeof AccountOnboardingSchemaDefinition>;
export interface AccountOnboardingSchemaInput extends z.input<typeof AccountOnboardingSchemaDefinition> {
}
/**
 * The next web onboarding step an enrolled account reaches and its progress.
 *
 * @openapiSchema AccountOnboarding
 * @contractShape account.onboarding
 * @contractRole canonical
 */
export declare const AccountOnboardingSchema: z.ZodType<AccountOnboardingDefinition, AccountOnboardingSchemaInput>;
export type AccountOnboarding = z.infer<typeof AccountOnboardingSchema>;
export {};
