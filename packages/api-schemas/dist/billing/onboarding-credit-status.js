// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const BillingOnboardingCreditStatusSchemaKnownMembers = z.enum([
    "PHONE_REQUIRED",
    "ELIGIBLE",
    "PENDING",
    "GRANTED",
    "ALREADY_REDEEMED",
    "INELIGIBLE",
    "CARD_REQUIRED",
    "CONNECTION_REQUIRED",
]);
/**
 * Server-confirmed progress of the one-time promotional credit award.
 *
 * @openapiSchema BillingOnboardingCreditStatus
 * @contractShape billing.onboarding-credit-status
 * @contractRole canonical
 */
export const BillingOnboardingCreditStatusSchema = Object.assign(z.union([BillingOnboardingCreditStatusSchemaKnownMembers, z.string()]), { enum: BillingOnboardingCreditStatusSchemaKnownMembers.enum });
