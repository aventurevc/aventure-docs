// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const AccountOnboardingConnectOfferSchemaKnownMembers = z.enum(["UNSEEN", "SKIPPED", "COMPLETED"]);
/**
 * Whether the optional connect-assistant onboarding step is unseen, skipped, or completed
 *
 * @openapiSchema AccountOnboardingConnectOffer
 * @contractShape account.onboarding-connect-offer
 * @contractRole canonical
 */
export const AccountOnboardingConnectOfferSchema = Object.assign(z.union([AccountOnboardingConnectOfferSchemaKnownMembers, z.string()]), { enum: AccountOnboardingConnectOfferSchemaKnownMembers.enum });
