// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AccountOnboardingActionSchema } from "./onboarding-action.js";
const AccountOnboardingMutationSchemaDefinition = z.object({
    /** KEEP_COMPANY or SKIP_COMPANY leaves the company step for the first search without changing the saved company; FINISH_SEARCH completes onboarding; SKIP_TRIAL_OFFER turns the unseen trial offer into skipped; SKIP_CONNECT_OFFER skips the optional connect step; COMPLETE_CONNECT_OFFER marks the optional connect step completed. */
    action: AccountOnboardingActionSchema,
});
/**
 * The transition to apply to the caller's onboarding progress.
 *
 * @openapiSchema AccountOnboardingMutation
 * @contractShape account.onboarding-mutation
 * @contractRole canonical
 */
export const AccountOnboardingMutationSchema = AccountOnboardingMutationSchemaDefinition;
