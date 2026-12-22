import { z } from "zod/v4";
declare const ValuationComparisonRevenueSchemaDefinition: z.ZodObject<{
    amountUsd: z.ZodNumber;
    kind: z.ZodEnum<{
        ESTIMATED: "ESTIMATED";
        STATED: "STATED";
    }>;
    periodEnd: z.ZodISODate;
}, z.core.$strip>;
type ValuationComparisonRevenueDefinition = z.infer<typeof ValuationComparisonRevenueSchemaDefinition>;
export interface ValuationComparisonRevenueSchemaInput extends z.input<typeof ValuationComparisonRevenueSchemaDefinition> {
}
/**
 * The company's annual revenue used in the comparison and the period it covers.
 *
 * @openapiSchema ValuationComparisonRevenue
 * @contractShape valuation.comparison-revenue
 * @contractRole canonical
 */
export declare const ValuationComparisonRevenueSchema: z.ZodType<ValuationComparisonRevenueDefinition, ValuationComparisonRevenueSchemaInput>;
export type ValuationComparisonRevenue = z.infer<typeof ValuationComparisonRevenueSchema>;
export {};
