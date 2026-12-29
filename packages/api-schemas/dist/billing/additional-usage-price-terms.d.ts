import { z } from "zod/v4";
declare const BillingAdditionalUsagePriceTermsSchemaDefinition: z.ZodObject<{
    meter: z.ZodArray<z.ZodType<{
        type: string;
        unitAmount: number;
    }, import("./catalog-additional-usage.ts").BillingCatalogAdditionalUsageSchemaInput, z.core.$ZodTypeInternals<{
        type: string;
        unitAmount: number;
    }, import("./catalog-additional-usage.ts").BillingCatalogAdditionalUsageSchemaInput>>>;
}, z.core.$strip>;
type BillingAdditionalUsagePriceTermsDefinition = z.infer<typeof BillingAdditionalUsagePriceTermsSchemaDefinition>;
export interface BillingAdditionalUsagePriceTermsSchemaInput extends z.input<typeof BillingAdditionalUsagePriceTermsSchemaDefinition> {
}
/**
 * Prices per unit of additional usage in US cents.
 *
 * @openapiSchema BillingAdditionalUsagePriceTerms
 * @contractShape billing.additional-usage-price-terms
 * @contractRole canonical
 */
export declare const BillingAdditionalUsagePriceTermsSchema: z.ZodType<BillingAdditionalUsagePriceTermsDefinition, BillingAdditionalUsagePriceTermsSchemaInput>;
export type BillingAdditionalUsagePriceTerms = z.infer<typeof BillingAdditionalUsagePriceTermsSchema>;
export {};
