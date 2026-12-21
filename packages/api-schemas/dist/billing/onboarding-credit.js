// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { BillingIncentiveCreditSchema } from "./incentive-credit.js";
import { BillingOnboardingCreditStatusSchema } from "./onboarding-credit-status.js";
const BillingOnboardingCreditSchemaDefinition = z.object({
    amountCents: z.number().int(),
    /** ISO 4217 currency code. */
    currency: z.string(),
    grantedAt: z.iso.datetime({ offset: true }).nullish(),
    /** All available promotional credit incentives and their current status. */
    incentive: z.array(BillingIncentiveCreditSchema).optional(),
    status: BillingOnboardingCreditStatusSchema,
});
/**
 * Current verified-phone credit eligibility, confirmed grant, and connector credit incentives.
 *
 * @openapiSchema BillingOnboardingCredit
 * @contractShape billing.onboarding-credit
 * @contractRole canonical
 */
export const BillingOnboardingCreditSchema = BillingOnboardingCreditSchemaDefinition;
