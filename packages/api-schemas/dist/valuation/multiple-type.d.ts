import { z } from "zod/v4";
/**
 * Valuation multiple basis used for a listed-company comparison.
 *
 * @openapiSchema ValuationMultipleType
 * @contractShape valuation.multiple-type
 * @contractRole canonical
 */
export declare const ValuationMultipleTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    EV_TO_EBITDA: "EV_TO_EBITDA";
    GROWTH_ADJUSTED_REVENUE: "GROWTH_ADJUSTED_REVENUE";
    MARKET_VALUE_TO_REVENUE: "MARKET_VALUE_TO_REVENUE";
    PERCENT_OF_RAUM: "PERCENT_OF_RAUM";
    PRICE_TO_BOOK: "PRICE_TO_BOOK";
    PRICE_TO_EARNINGS: "PRICE_TO_EARNINGS";
}>, z.ZodString]> & {
    enum: {
        EV_TO_EBITDA: "EV_TO_EBITDA";
        GROWTH_ADJUSTED_REVENUE: "GROWTH_ADJUSTED_REVENUE";
        MARKET_VALUE_TO_REVENUE: "MARKET_VALUE_TO_REVENUE";
        PERCENT_OF_RAUM: "PERCENT_OF_RAUM";
        PRICE_TO_BOOK: "PRICE_TO_BOOK";
        PRICE_TO_EARNINGS: "PRICE_TO_EARNINGS";
    };
};
export type ValuationMultipleType = z.infer<typeof ValuationMultipleTypeSchema>;
