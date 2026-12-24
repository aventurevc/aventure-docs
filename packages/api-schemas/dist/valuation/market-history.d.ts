import { z } from "zod/v4";
/**
 * Share price times the latest reported share count. A private valuation usually counts every share the company could issue, so the two are close but not the same measure.
 *
 * @openapiSchema ValuationMarketHistory
 * @contractShape valuation.market-history
 * @contractRole canonical
 */
export declare const ValuationMarketHistorySchema: z.ZodObject<{
    close: z.ZodArray<z.ZodType<{
        date: string;
        priceUsd: number;
        valueText: string;
        valueUsd: number;
    }, import("./market-close.ts").ValuationMarketCloseSchemaInput, z.core.$ZodTypeInternals<{
        date: string;
        priceUsd: number;
        valueText: string;
        valueUsd: number;
    }, import("./market-close.ts").ValuationMarketCloseSchemaInput>>>;
    listedOn: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    sharesAsOf: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    sharesOutstanding: z.ZodNumber;
    ticker: z.ZodString;
}, z.core.$strip>;
export interface ValuationMarketHistorySchemaInput extends z.input<typeof ValuationMarketHistorySchema> {
}
export type ValuationMarketHistory = z.infer<typeof ValuationMarketHistorySchema>;
