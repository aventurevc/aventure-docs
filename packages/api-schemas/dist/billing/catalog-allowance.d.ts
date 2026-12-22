import { z } from "zod/v4";
declare const BillingCatalogAllowanceSchemaDefinition: z.ZodObject<{
    limit: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    localizedLabel: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
        localeTag: string;
        title: string;
    }, import("./localized-allowance-label.ts").BillingLocalizedAllowanceLabelSchemaInput, z.core.$ZodTypeInternals<{
        localeTag: string;
        title: string;
    }, import("./localized-allowance-label.ts").BillingLocalizedAllowanceLabelSchemaInput>>>>>;
    period: z.ZodOptional<z.ZodEnum<{
        DAY: "DAY";
        MONTH: "MONTH";
    }>>;
    type: z.ZodUnion<readonly [z.ZodEnum<{
        COMPANY: "COMPANY";
        ENTITY_BRAND: "ENTITY_BRAND";
        ENTITY_VIEW: "ENTITY_VIEW";
        PERSON: "PERSON";
        PERSON_VIEW: "PERSON_VIEW";
        WEB_SEARCH: "WEB_SEARCH";
    }>, z.ZodString]> & {
        enum: {
            COMPANY: "COMPANY";
            ENTITY_BRAND: "ENTITY_BRAND";
            ENTITY_VIEW: "ENTITY_VIEW";
            PERSON: "PERSON";
            PERSON_VIEW: "PERSON_VIEW";
            WEB_SEARCH: "WEB_SEARCH";
        };
    };
}, z.core.$strip>;
type BillingCatalogAllowanceDefinition = z.infer<typeof BillingCatalogAllowanceSchemaDefinition>;
export interface BillingCatalogAllowanceSchemaInput extends z.input<typeof BillingCatalogAllowanceSchemaDefinition> {
}
/**
 * A tier's cap for one metered allowance.
 *
 * @openapiSchema BillingCatalogAllowance
 * @contractShape billing.catalog-allowance
 * @contractRole canonical
 */
export declare const BillingCatalogAllowanceSchema: z.ZodType<BillingCatalogAllowanceDefinition, BillingCatalogAllowanceSchemaInput>;
export type BillingCatalogAllowance = z.infer<typeof BillingCatalogAllowanceSchema>;
export {};
