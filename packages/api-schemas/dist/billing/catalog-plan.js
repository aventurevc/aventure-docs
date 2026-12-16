// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { BillingPlanTypeSchema } from "./plan-type.js";
import { BillingSurfaceTypeSchema } from "./surface-type.js";
import { BillingTierTypeSchema } from "./tier-type.js";
const BillingCatalogPlanSchemaDefinition = z.object({
    /** App Store product id that sells this plan in the iOS and Mac apps; absent when the plan sells only on the web. */
    appStoreProductId: z.string().nullish(),
    /** ISO 8601 billing period. */
    cadence: z.string(),
    /** ISO 4217 currency code. */
    currency: z.string(),
    /** Optional variant-specific description overriding tier copy. */
    description: z.string().nullish(),
    displayName: z.string(),
    /** Free trial duration in days for a new Stripe Checkout on the Customer's first transaction; absent when this plan has no free trial. Payment details are required; the plan automatically renews at unitAmount per cadence afterward. Existing subscription changes receive no trial. App Store eligibility and offers come from StoreKit separately. */
    freeTrialDays: z.int().nullish(),
    /** Whether existing subscribers renew on this plan without auto-migration. */
    grandfatherRenewable: z.boolean().optional(),
    /** First invoice amount in currency minor units (USD cents) when an automatic, one-time Checkout offer is available; absent otherwise. Renewals use unitAmount. */
    introductoryAmount: z.number().int().nullish(),
    /** Whether this plan is the default variant for its tier and cadence. */
    isDefault: z.boolean().optional(),
    /** Optional variant-specific marketing feature bullets overriding tier copy. */
    marketingFeature: z.array(z.string()).nullish(),
    /** Whether workspaces on this plan are permitted to hide the aVenture mark on visitor pages. */
    permitsHideAventureMark: z.boolean().optional(),
    plan: BillingPlanTypeSchema,
    /** Retired plan codes whose buyers now get this plan; an old link naming one resolves here. */
    replacedPlan: z.array(BillingPlanTypeSchema).optional(),
    /** Display ordering within a surface. */
    sortOrder: z.int().optional(),
    /** Product interfaces where this plan variant is displayed. */
    surface: z.array(BillingSurfaceTypeSchema).optional(),
    tier: BillingTierTypeSchema,
    /** Price per cadence in currency minor units, not major units: USD cents (4900 means USD 49.00). */
    unitAmount: z.number().int(),
});
/**
 * One Checkout plan and its recurring price.
 *
 * @openapiSchema BillingCatalogPlan
 * @contractShape billing.catalog-plan
 * @contractRole canonical
 */
export const BillingCatalogPlanSchema = BillingCatalogPlanSchemaDefinition;
