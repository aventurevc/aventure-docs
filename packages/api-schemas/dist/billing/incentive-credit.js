// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { BillingOnboardingCreditStatusSchema } from "./onboarding-credit-status.js";
import { BillingPromotionTypeSchema } from "./promotion-type.js";
const BillingIncentiveCreditSchemaDefinition = z.object({
    amountCents: z.number().int(),
    /** When the first qualifying request succeeded for this incentive. */
    connectedAt: z.iso.datetime({ offset: true }).nullish(),
    /** Connected client that satisfied this incentive, when observed. */
    connectedClient: z.string().nullish(),
    /** ISO 4217 currency code. */
    currency: z.string(),
    grantedAt: z.iso.datetime({ offset: true }).nullish(),
    status: BillingOnboardingCreditStatusSchema,
    type: BillingPromotionTypeSchema,
});
/**
 * Status and confirmed grant details for one promotional credit incentive.
 *
 * @openapiSchema BillingIncentiveCredit
 * @contractShape billing.incentive-credit
 * @contractRole canonical
 */
export const BillingIncentiveCreditSchema = BillingIncentiveCreditSchemaDefinition;
