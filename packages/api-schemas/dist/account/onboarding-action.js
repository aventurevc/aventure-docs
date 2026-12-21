// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * The onboarding transition to apply
 *
 * @openapiSchema AccountOnboardingAction
 * @contractShape account.onboarding-action
 * @contractRole canonical
 */
export const AccountOnboardingActionSchema = z.enum([
    "KEEP_COMPANY",
    "SKIP_COMPANY",
    "FINISH_SEARCH",
    "SKIP_TRIAL_OFFER",
    "SKIP_CONNECT_OFFER",
    "COMPLETE_CONNECT_OFFER",
]);
