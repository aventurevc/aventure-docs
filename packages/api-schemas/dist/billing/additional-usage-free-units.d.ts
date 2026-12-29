import { z } from "zod/v4";
declare const BillingAdditionalUsageFreeUnitsSchemaDefinition: z.ZodObject<{
    company: z.ZodNumber;
    person: z.ZodNumber;
    search: z.ZodNumber;
    total: z.ZodNumber;
}, z.core.$strip>;
type BillingAdditionalUsageFreeUnitsDefinition = z.infer<typeof BillingAdditionalUsageFreeUnitsSchemaDefinition>;
export interface BillingAdditionalUsageFreeUnitsSchemaInput extends z.input<typeof BillingAdditionalUsageFreeUnitsSchemaDefinition> {
}
/**
 * Free units granted by category.
 *
 * @openapiSchema BillingAdditionalUsageFreeUnits
 * @contractShape billing.additional-usage-free-units
 * @contractRole canonical
 */
export declare const BillingAdditionalUsageFreeUnitsSchema: z.ZodType<BillingAdditionalUsageFreeUnitsDefinition, BillingAdditionalUsageFreeUnitsSchemaInput>;
export type BillingAdditionalUsageFreeUnits = z.infer<typeof BillingAdditionalUsageFreeUnitsSchema>;
export {};
