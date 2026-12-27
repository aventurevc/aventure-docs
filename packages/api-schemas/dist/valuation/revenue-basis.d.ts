import { z } from "zod/v4";
/**
 * How a run rate was turned into a yearly figure: annualized revenue or annual recurring revenue.
 *
 * @openapiSchema ValuationRevenueBasis
 * @contractShape valuation.revenue-basis
 * @contractRole canonical
 */
export declare const ValuationRevenueBasisSchema: z.ZodEnum<{
    ANNUALIZED_REVENUE: "ANNUALIZED_REVENUE";
    ANNUAL_RECURRING_REVENUE: "ANNUAL_RECURRING_REVENUE";
}>;
export type ValuationRevenueBasis = z.infer<typeof ValuationRevenueBasisSchema>;
