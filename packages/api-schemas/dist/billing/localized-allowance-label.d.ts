import { z } from "zod/v4";
declare const BillingLocalizedAllowanceLabelSchemaDefinition: z.ZodObject<{
    localeTag: z.ZodString;
    title: z.ZodString;
}, z.core.$strip>;
type BillingLocalizedAllowanceLabelDefinition = z.infer<typeof BillingLocalizedAllowanceLabelSchemaDefinition>;
export interface BillingLocalizedAllowanceLabelSchemaInput extends z.input<typeof BillingLocalizedAllowanceLabelSchemaDefinition> {
}
/**
 * The name of one billing allowance in one language or regional variant.
 *
 * @openapiSchema BillingLocalizedAllowanceLabel
 * @contractShape billing.localized-allowance-label
 * @contractRole canonical
 */
export declare const BillingLocalizedAllowanceLabelSchema: z.ZodType<BillingLocalizedAllowanceLabelDefinition, BillingLocalizedAllowanceLabelSchemaInput>;
export type BillingLocalizedAllowanceLabel = z.infer<typeof BillingLocalizedAllowanceLabelSchema>;
export {};
