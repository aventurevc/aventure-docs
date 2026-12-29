// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { BillingCatalogAdditionalUsageSchema } from "./catalog-additional-usage.js";
import { BillingCatalogCreditPackSchema } from "./catalog-credit-pack.js";
import { BillingCatalogPlanSchema } from "./catalog-plan.js";
import { BillingCatalogTierSchema } from "./catalog-tier.js";
import { BillingCheckoutIntroCatalogSchema } from "./checkout-intro-catalog.js";
import { BillingLookupPolicyHistoryEntrySchema } from "./lookup-policy-history-entry.js";
import { BillingOnboardingTrialCatalogSchema } from "./onboarding-trial-catalog.js";
import { BillingPaidLookupPolicySchema } from "./paid-lookup-policy.js";
import { BillingRouteOfferSchema } from "./route-offer.js";
const BillingCatalogSchemaDefinition = z.object({
    additionalUsage: z.array(BillingCatalogAdditionalUsageSchema),
    /** Opaque revision of the Pay as You Go Usage prices, credit packs, and invoice increments listed here. Send it as expectedPriceRevision with expectedTermsRevision when saving reviewed Pay as You Go Usage terms. Always present; optional so older readers accept responses without it. */
    additionalUsagePriceRevision: z.string().optional(),
    /** Active revision of app.billing_catalog that produced this public catalog. */
    catalogRevision: z.int().nullish(),
    /** Optional checkout-only multi-month introductory offer alternative. */
    checkoutIntroOffer: BillingCheckoutIntroCatalogSchema.nullish(),
    creditPack: z.array(BillingCatalogCreditPackSchema),
    /** Invoice increments a USAGE_INVOICE subscriber may choose, in cents. */
    invoiceIncrementCents: z.array(z.number().int()),
    /** Active lookup and enrichment limits for Pro subscribers, when configured. */
    lookupPolicy: BillingPaidLookupPolicySchema.nullish(),
    /** Changes to the published lookup limits within the most recent 50 billing catalog activations, newest first. */
    lookupPolicyHistory: z.array(BillingLookupPolicyHistoryEntrySchema).max(50).nullish(),
    /** Onboarding trial configuration (days and target plan). */
    onboardingTrial: BillingOnboardingTrialCatalogSchema.nullish(),
    plan: z.array(BillingCatalogPlanSchema),
    /** Page-route to plan-code bindings for marketing surfaces and A/B variants. */
    routeOffer: z.array(BillingRouteOfferSchema).optional(),
    tier: z.array(BillingCatalogTierSchema),
});
/**
 * Every self-serve tier with its included allowances and their periods, every plan Checkout sells, onboarding trial metadata, route-to-plan bindings, and the prices of eligible usage past those caps. The operator-granted Startups and Unlimited tiers are not sold through Checkout and are omitted.
 *
 * @openapiSchema BillingCatalog
 * @contractShape billing.catalog
 * @contractRole canonical
 */
export const BillingCatalogSchema = BillingCatalogSchemaDefinition;
