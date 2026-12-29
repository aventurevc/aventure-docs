import { z } from "zod/v4";
declare const BillingCatalogSchemaDefinition: z.ZodObject<{
    additionalUsage: z.ZodArray<z.ZodType<{
        type: string;
        unitAmount: number;
    }, import("./catalog-additional-usage.ts").BillingCatalogAdditionalUsageSchemaInput, z.core.$ZodTypeInternals<{
        type: string;
        unitAmount: number;
    }, import("./catalog-additional-usage.ts").BillingCatalogAdditionalUsageSchemaInput>>>;
    additionalUsagePriceRevision: z.ZodOptional<z.ZodString>;
    catalogRevision: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    checkoutIntroOffer: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        durationMonths: z.ZodInt;
        plan: z.ZodUnion<readonly [z.ZodEnum<{
            PLUS_MONTHLY: "PLUS_MONTHLY";
            PLUS_YEARLY: "PLUS_YEARLY";
            PRO_MONTHLY: "PRO_MONTHLY";
            PRO_YEARLY: "PRO_YEARLY";
            PRO_YEARLY_PROMOTION: "PRO_YEARLY_PROMOTION";
            STARTUPS_MONTHLY: "STARTUPS_MONTHLY";
            UNLIMITED_MONTHLY: "UNLIMITED_MONTHLY";
        }>, z.ZodString]> & {
            enum: {
                PLUS_MONTHLY: "PLUS_MONTHLY";
                PLUS_YEARLY: "PLUS_YEARLY";
                PRO_MONTHLY: "PRO_MONTHLY";
                PRO_YEARLY: "PRO_YEARLY";
                PRO_YEARLY_PROMOTION: "PRO_YEARLY_PROMOTION";
                STARTUPS_MONTHLY: "STARTUPS_MONTHLY";
                UNLIMITED_MONTHLY: "UNLIMITED_MONTHLY";
            };
        };
        unitAmount: z.ZodNumber;
    }, z.core.$strip>>>;
    creditPack: z.ZodArray<z.ZodType<{
        amountCents: number;
        appStoreProductId?: string | null | undefined;
        pack: "USD_100" | "USD_25" | "USD_250" | "USD_50";
    }, import("./catalog-credit-pack.ts").BillingCatalogCreditPackSchemaInput, z.core.$ZodTypeInternals<{
        amountCents: number;
        appStoreProductId?: string | null | undefined;
        pack: "USD_100" | "USD_25" | "USD_250" | "USD_50";
    }, import("./catalog-credit-pack.ts").BillingCatalogCreditPackSchemaInput>>>;
    invoiceIncrementCents: z.ZodArray<z.ZodNumber>;
    lookupPolicy: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        extraQueuedEnrichmentsPerUtcDay: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        liveEnrichmentsPerHour: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        liveEnrichmentsPerUtcDay: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        sharedLookupsPerMinute: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    }, z.core.$strip>>>;
    lookupPolicyHistory: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
        effectiveAt: string;
        lookupPolicy?: {
            extraQueuedEnrichmentsPerUtcDay?: number | null | undefined;
            liveEnrichmentsPerHour?: number | null | undefined;
            liveEnrichmentsPerUtcDay?: number | null | undefined;
            sharedLookupsPerMinute?: number | null | undefined;
        } | null | undefined;
    }, import("./lookup-policy-history-entry.ts").BillingLookupPolicyHistoryEntrySchemaInput, z.core.$ZodTypeInternals<{
        effectiveAt: string;
        lookupPolicy?: {
            extraQueuedEnrichmentsPerUtcDay?: number | null | undefined;
            liveEnrichmentsPerHour?: number | null | undefined;
            liveEnrichmentsPerUtcDay?: number | null | undefined;
            sharedLookupsPerMinute?: number | null | undefined;
        } | null | undefined;
    }, import("./lookup-policy-history-entry.ts").BillingLookupPolicyHistoryEntrySchemaInput>>>>>;
    onboardingTrial: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        eligibleTier: z.ZodUnion<readonly [z.ZodEnum<{
            ESSENTIAL: "ESSENTIAL";
            PLUS: "PLUS";
            PRO: "PRO";
            STARTUPS: "STARTUPS";
            UNLIMITED: "UNLIMITED";
        }>, z.ZodString]> & {
            enum: {
                ESSENTIAL: "ESSENTIAL";
                PLUS: "PLUS";
                PRO: "PRO";
                STARTUPS: "STARTUPS";
                UNLIMITED: "UNLIMITED";
            };
        };
        headline: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        plan: z.ZodUnion<readonly [z.ZodEnum<{
            PLUS_MONTHLY: "PLUS_MONTHLY";
            PLUS_YEARLY: "PLUS_YEARLY";
            PRO_MONTHLY: "PRO_MONTHLY";
            PRO_YEARLY: "PRO_YEARLY";
            PRO_YEARLY_PROMOTION: "PRO_YEARLY_PROMOTION";
            STARTUPS_MONTHLY: "STARTUPS_MONTHLY";
            UNLIMITED_MONTHLY: "UNLIMITED_MONTHLY";
        }>, z.ZodString]> & {
            enum: {
                PLUS_MONTHLY: "PLUS_MONTHLY";
                PLUS_YEARLY: "PLUS_YEARLY";
                PRO_MONTHLY: "PRO_MONTHLY";
                PRO_YEARLY: "PRO_YEARLY";
                PRO_YEARLY_PROMOTION: "PRO_YEARLY_PROMOTION";
                STARTUPS_MONTHLY: "STARTUPS_MONTHLY";
                UNLIMITED_MONTHLY: "UNLIMITED_MONTHLY";
            };
        };
        trialDays: z.ZodInt;
    }, z.core.$strip>>>;
    plan: z.ZodArray<z.ZodType<{
        appStoreProductId?: string | null | undefined;
        cadence: string;
        currency: string;
        description?: string | null | undefined;
        displayName: string;
        freeTrialDays?: number | null | undefined;
        grandfatherRenewable?: boolean | undefined;
        introductoryAmount?: number | null | undefined;
        isDefault?: boolean | undefined;
        marketingFeature?: string[] | null | undefined;
        permitsHideAventureMark?: boolean | undefined;
        plan: string;
        replacedPlan?: string[] | undefined;
        sortOrder?: number | undefined;
        surface?: string[] | undefined;
        tier: string;
        unitAmount: number;
    }, import("./catalog-plan.ts").BillingCatalogPlanSchemaInput, z.core.$ZodTypeInternals<{
        appStoreProductId?: string | null | undefined;
        cadence: string;
        currency: string;
        description?: string | null | undefined;
        displayName: string;
        freeTrialDays?: number | null | undefined;
        grandfatherRenewable?: boolean | undefined;
        introductoryAmount?: number | null | undefined;
        isDefault?: boolean | undefined;
        marketingFeature?: string[] | null | undefined;
        permitsHideAventureMark?: boolean | undefined;
        plan: string;
        replacedPlan?: string[] | undefined;
        sortOrder?: number | undefined;
        surface?: string[] | undefined;
        tier: string;
        unitAmount: number;
    }, import("./catalog-plan.ts").BillingCatalogPlanSchemaInput>>>;
    routeOffer: z.ZodOptional<z.ZodArray<z.ZodType<{
        defaultPlan?: string | null | undefined;
        plan: string[];
        route: string;
        variant: {
            defaultPlan?: string | null | undefined;
            key: string;
            plan: string[];
            trialDays?: number | null | undefined;
        }[];
    }, import("./route-offer.ts").BillingRouteOfferSchemaInput, z.core.$ZodTypeInternals<{
        defaultPlan?: string | null | undefined;
        plan: string[];
        route: string;
        variant: {
            defaultPlan?: string | null | undefined;
            key: string;
            plan: string[];
            trialDays?: number | null | undefined;
        }[];
    }, import("./route-offer.ts").BillingRouteOfferSchemaInput>>>>;
    tier: z.ZodArray<z.ZodType<{
        aiCreditLimit?: number | null | undefined;
        allowance: {
            limit?: number | null | undefined;
            localizedLabel?: {
                localeTag: string;
                title: string;
            }[] | null | undefined;
            period?: "DAY" | "MONTH" | undefined;
            type: string;
        }[];
        ctaLabel?: string | null | undefined;
        description: string;
        displayName: string;
        lookupDailyLimit?: number | null | undefined;
        marketingFeature?: string[] | undefined;
        permitsHideAventureMark?: boolean | undefined;
        searchDailyLimit?: number | null | undefined;
        tier: string;
    }, import("./catalog-tier.ts").BillingCatalogTierSchemaInput, z.core.$ZodTypeInternals<{
        aiCreditLimit?: number | null | undefined;
        allowance: {
            limit?: number | null | undefined;
            localizedLabel?: {
                localeTag: string;
                title: string;
            }[] | null | undefined;
            period?: "DAY" | "MONTH" | undefined;
            type: string;
        }[];
        ctaLabel?: string | null | undefined;
        description: string;
        displayName: string;
        lookupDailyLimit?: number | null | undefined;
        marketingFeature?: string[] | undefined;
        permitsHideAventureMark?: boolean | undefined;
        searchDailyLimit?: number | null | undefined;
        tier: string;
    }, import("./catalog-tier.ts").BillingCatalogTierSchemaInput>>>;
}, z.core.$strip>;
type BillingCatalogDefinition = z.infer<typeof BillingCatalogSchemaDefinition>;
export interface BillingCatalogSchemaInput extends z.input<typeof BillingCatalogSchemaDefinition> {
}
/**
 * Every self-serve tier with its included allowances and their periods, every plan Checkout sells, onboarding trial metadata, route-to-plan bindings, and the prices of eligible usage past those caps. The operator-granted Startups and Unlimited tiers are not sold through Checkout and are omitted.
 *
 * @openapiSchema BillingCatalog
 * @contractShape billing.catalog
 * @contractRole canonical
 */
export declare const BillingCatalogSchema: z.ZodType<BillingCatalogDefinition, BillingCatalogSchemaInput>;
export type BillingCatalog = z.infer<typeof BillingCatalogSchema>;
export {};
