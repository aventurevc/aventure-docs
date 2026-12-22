import { z } from "zod/v4";
declare const BillingCatalogTierSchemaDefinition: z.ZodObject<{
    aiCreditLimit: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    allowance: z.ZodArray<z.ZodType<{
        limit?: number | null | undefined;
        localizedLabel?: {
            localeTag: string;
            title: string;
        }[] | null | undefined;
        period?: "DAY" | "MONTH" | undefined;
        type: string;
    }, import("./catalog-allowance.ts").BillingCatalogAllowanceSchemaInput, z.core.$ZodTypeInternals<{
        limit?: number | null | undefined;
        localizedLabel?: {
            localeTag: string;
            title: string;
        }[] | null | undefined;
        period?: "DAY" | "MONTH" | undefined;
        type: string;
    }, import("./catalog-allowance.ts").BillingCatalogAllowanceSchemaInput>>>;
    ctaLabel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodString;
    displayName: z.ZodString;
    lookupDailyLimit: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    marketingFeature: z.ZodOptional<z.ZodArray<z.ZodString>>;
    permitsHideAventureMark: z.ZodOptional<z.ZodBoolean>;
    searchDailyLimit: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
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
}, z.core.$strip>;
type BillingCatalogTierDefinition = z.infer<typeof BillingCatalogTierSchemaDefinition>;
export interface BillingCatalogTierSchemaInput extends z.input<typeof BillingCatalogTierSchemaDefinition> {
}
/**
 * One self-serve tier and the limits and periods of its included allowances.
 *
 * @openapiSchema BillingCatalogTier
 * @contractShape billing.catalog-tier
 * @contractRole canonical
 */
export declare const BillingCatalogTierSchema: z.ZodType<BillingCatalogTierDefinition, BillingCatalogTierSchemaInput>;
export type BillingCatalogTier = z.infer<typeof BillingCatalogTierSchema>;
export {};
