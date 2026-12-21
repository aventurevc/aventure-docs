// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const AccountOnboardingTrialOfferSchemaKnownMembers = z.enum(["UNSEEN", "SKIPPED", "STARTED"]);
/**
 * Whether the one-time trial offer is unseen, skipped, or started
 *
 * @openapiSchema AccountOnboardingTrialOffer
 * @contractShape account.onboarding-trial-offer
 * @contractRole canonical
 */
export const AccountOnboardingTrialOfferSchema = Object.assign(z.union([AccountOnboardingTrialOfferSchemaKnownMembers, z.string()]), { enum: AccountOnboardingTrialOfferSchemaKnownMembers.enum });
