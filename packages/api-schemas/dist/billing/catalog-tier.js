// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { BillingCatalogAllowanceSchema } from "./catalog-allowance.js";
import { BillingTierTypeSchema } from "./tier-type.js";
const BillingCatalogTierSchemaDefinition = z.object({
    /** Researchly AI credits per Researchly billing period; 0 withholds them and absent means uncapped. */
    aiCreditLimit: z.int().nullish(),
    allowance: z.array(BillingCatalogAllowanceSchema),
    /** Primary call-to-action button label for this tier. */
    ctaLabel: z.string().nullish(),
    /** Who the tier is for, in one or two sentences; it states no caps or prices, which allowance and plan carry. */
    description: z.string(),
    displayName: z.string(),
    /** Name lookups per UTC day without a paid plan; past it a lookup answers 402 subscription_required until the next UTC day. Absent on a paid tier, which has no daily lookup gate. */
    lookupDailyLimit: z.int().nullish(),
    /** Marketing feature bullets shown on pricing cards and native paywalls. */
    marketingFeature: z.array(z.string()).optional(),
    /** Whether this tier permits hiding the aVenture mark on visitor pages unless overridden on the plan. */
    permitsHideAventureMark: z.boolean().optional(),
    /** Searches per UTC day without a paid plan: one per request to POST /v1/search/natural/entities, POST /v1/search/natural/people, or POST /v1/search; link search always needs a paid plan. Past it a search answers 402 subscription_required until the next UTC day. Absent on a paid tier, which has no daily search gate. */
    searchDailyLimit: z.int().nullish(),
    tier: BillingTierTypeSchema,
});
/**
 * One self-serve tier and the limits and periods of its included allowances.
 *
 * @openapiSchema BillingCatalogTier
 * @contractShape billing.catalog-tier
 * @contractRole canonical
 */
export const BillingCatalogTierSchema = BillingCatalogTierSchemaDefinition;
