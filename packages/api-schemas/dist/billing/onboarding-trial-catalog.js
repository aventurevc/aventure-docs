// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { BillingPlanTypeSchema } from "./plan-type.js";
import { BillingTierTypeSchema } from "./tier-type.js";
/**
 * Onboarding trial length and target plan offered after initial account setup.
 *
 * @openapiSchema BillingOnboardingTrialCatalog
 * @endpoint GET /v1/billing/plans
 * @usedBySchema BillingCatalogSchema
 * @contractShape billing.onboarding-trial-catalog
 * @contractRole canonical
 */
export const BillingOnboardingTrialCatalogSchema = z.object({
    description: z.string().nullish(),
    eligibleTier: BillingTierTypeSchema,
    headline: z.string().nullish(),
    plan: BillingPlanTypeSchema,
    trialDays: z.int(),
});
//# sourceMappingURL=onboarding-trial-catalog.js.map