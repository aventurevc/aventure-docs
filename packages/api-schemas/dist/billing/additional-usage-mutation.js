// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { BillingAdditionalUsageFundingTypeSchema } from "./additional-usage-funding-type.js";
const BillingAdditionalUsageMutationSchemaDefinition = z.object({
    /** Exact user quote authorizing this delegated settings change, including the funding and monthly cap decision (keep, set, or no cap). Required for delegated changes that enable usage or change funding, cap, or invoice increment. Ask the user first; send their words unchanged. This quote is retained verbatim, never returned as settings. */
    authorizationQuote: z.string().max(4000).nullish(),
    /** Allow or stop charges for eligible usage beyond included allowances. */
    enabled: z.boolean().nullish(),
    /** The plan catalog's additionalUsagePriceRevision from the prices the user reviewed, sent with expectedTermsRevision. */
    expectedPriceRevision: z.string().nullish(),
    /** The termsRevision the user reviewed, sent with expectedPriceRevision; sending only one is rejected. When either is no longer current, nothing is saved and the request fails with 409 billing_additional_usage_terms_changed. Omitting both skips the check. */
    expectedTermsRevision: z.string().nullish(),
    funding: BillingAdditionalUsageFundingTypeSchema.nullish(),
    /** Unbilled cents that trigger a USAGE_INVOICE invoice; defaults to 1000 ($10). */
    invoiceIncrementCents: z.number().int().nullish(),
    /** Optional monthly usage spend cap in cents; null clears it for either funding type. */
    spendCapCents: z.number().int().nullish(),
});
/**
 * Merge patch of Pay as You Go Usage settings: omission preserves a setting and null clears it. Enabling requires funding; USAGE_INVOICE also requires invoiceIncrementCents. A permission-only initial save stays disabled with PREPAID_CREDIT and provisions nothing.
 *
 * @openapiSchema BillingAdditionalUsageMutation
 * @contractShape billing.additional-usage-mutation
 * @contractRole canonical
 */
export const BillingAdditionalUsageMutationSchema = BillingAdditionalUsageMutationSchemaDefinition;
