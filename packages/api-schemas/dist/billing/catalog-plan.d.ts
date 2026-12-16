import { z } from "zod/v4";
declare const BillingCatalogPlanSchemaDefinition: z.ZodObject<{
    appStoreProductId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    cadence: z.ZodString;
    currency: z.ZodString;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    displayName: z.ZodString;
    freeTrialDays: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    grandfatherRenewable: z.ZodOptional<z.ZodBoolean>;
    introductoryAmount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    isDefault: z.ZodOptional<z.ZodBoolean>;
    marketingFeature: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
    permitsHideAventureMark: z.ZodOptional<z.ZodBoolean>;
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
    replacedPlan: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodEnum<{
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
    }>>;
    sortOrder: z.ZodOptional<z.ZodInt>;
    surface: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodEnum<{
        APPLE_APP: "APPLE_APP";
        DATA_ROOMS: "DATA_ROOMS";
        HOMEPAGE: "HOMEPAGE";
        LANDING_PAGE: "LANDING_PAGE";
        MCP_CLI: "MCP_CLI";
        ONBOARDING_TRIAL: "ONBOARDING_TRIAL";
        PRICING_PAGE: "PRICING_PAGE";
        SETTINGS_PICKER: "SETTINGS_PICKER";
    }>, z.ZodString]> & {
        enum: {
            APPLE_APP: "APPLE_APP";
            DATA_ROOMS: "DATA_ROOMS";
            HOMEPAGE: "HOMEPAGE";
            LANDING_PAGE: "LANDING_PAGE";
            MCP_CLI: "MCP_CLI";
            ONBOARDING_TRIAL: "ONBOARDING_TRIAL";
            PRICING_PAGE: "PRICING_PAGE";
            SETTINGS_PICKER: "SETTINGS_PICKER";
        };
    }>>;
    tier: z.ZodUnion<readonly [z.ZodEnum<{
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
    unitAmount: z.ZodNumber;
}, z.core.$strip>;
type BillingCatalogPlanDefinition = z.infer<typeof BillingCatalogPlanSchemaDefinition>;
export interface BillingCatalogPlanSchemaInput extends z.input<typeof BillingCatalogPlanSchemaDefinition> {
}
/**
 * One Checkout plan and its recurring price.
 *
 * @openapiSchema BillingCatalogPlan
 * @contractShape billing.catalog-plan
 * @contractRole canonical
 */
export declare const BillingCatalogPlanSchema: z.ZodType<BillingCatalogPlanDefinition, BillingCatalogPlanSchemaInput>;
export type BillingCatalogPlan = z.infer<typeof BillingCatalogPlanSchema>;
export {};
