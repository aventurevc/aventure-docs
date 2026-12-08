import { z } from "zod/v4";
/**
 * Onboarding trial length and target plan offered after initial account setup.
 *
 * @openapiSchema BillingOnboardingTrialCatalog
 * @endpoint GET /v1/billing/plans
 * @usedBySchema BillingCatalogSchema
 * @contractShape billing.onboarding-trial-catalog
 * @contractRole canonical
 */
export declare const BillingOnboardingTrialCatalogSchema: z.ZodObject<{
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    eligibleTier: z.ZodUnion<readonly [z.ZodEnum<{
        ESSENTIAL: "ESSENTIAL";
        PLUS: "PLUS";
        PRO: "PRO";
        STARTUPS: "STARTUPS";
        UNLIMITED: "UNLIMITED";
    }>, z.ZodString]> & {
        enum: {
            ESSENTIAL: "ESSENTIAL";
            PLUS: "PLUS";
            PRO: "PRO";
            STARTUPS: "STARTUPS";
            UNLIMITED: "UNLIMITED";
        };
    };
    headline: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    plan: z.ZodUnion<readonly [z.ZodEnum<{
        PLUS_MONTHLY: "PLUS_MONTHLY";
        PLUS_YEARLY: "PLUS_YEARLY";
        PRO_MONTHLY: "PRO_MONTHLY";
        PRO_YEARLY: "PRO_YEARLY";
        PRO_YEARLY_PROMOTION: "PRO_YEARLY_PROMOTION";
        STARTUPS_MONTHLY: "STARTUPS_MONTHLY";
        UNLIMITED_MONTHLY: "UNLIMITED_MONTHLY";
    }>, z.ZodString]> & {
        enum: {
            PLUS_MONTHLY: "PLUS_MONTHLY";
            PLUS_YEARLY: "PLUS_YEARLY";
            PRO_MONTHLY: "PRO_MONTHLY";
            PRO_YEARLY: "PRO_YEARLY";
            PRO_YEARLY_PROMOTION: "PRO_YEARLY_PROMOTION";
            STARTUPS_MONTHLY: "STARTUPS_MONTHLY";
            UNLIMITED_MONTHLY: "UNLIMITED_MONTHLY";
        };
    };
    trialDays: z.ZodInt;
}, z.core.$strip>;
export interface BillingOnboardingTrialCatalogSchemaInput extends z.input<typeof BillingOnboardingTrialCatalogSchema> {
}
export type BillingOnboardingTrialCatalog = z.infer<typeof BillingOnboardingTrialCatalogSchema>;
//# sourceMappingURL=onboarding-trial-catalog.d.ts.map