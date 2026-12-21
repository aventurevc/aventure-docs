// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AccountOnboardingConnectOfferSchema } from "./onboarding-connect-offer.js";
import { AccountOnboardingStepSchema } from "./onboarding-step.js";
import { AccountOnboardingTrialOfferSchema } from "./onboarding-trial-offer.js";
const AccountOnboardingSchemaDefinition = z.object({
    /** Progress through onboarding: 33, 67, or 100 */
    completionPercent: z.int(),
    /** The optional connect-assistant step: unseen, skipped, or completed */
    connectOffer: AccountOnboardingConnectOfferSchema.optional(),
    /** The step the account reaches next */
    nextStep: AccountOnboardingStepSchema,
    /** The one-time trial offer: unseen, skipped, or started */
    trialOffer: AccountOnboardingTrialOfferSchema,
});
/**
 * The next web onboarding step an enrolled account reaches and its progress.
 *
 * @openapiSchema AccountOnboarding
 * @contractShape account.onboarding
 * @contractRole canonical
 */
export const AccountOnboardingSchema = AccountOnboardingSchemaDefinition;
