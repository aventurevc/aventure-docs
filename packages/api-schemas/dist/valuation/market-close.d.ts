import { z } from "zod/v4";
declare const ValuationMarketCloseSchemaDefinition: z.ZodObject<{
    date: z.ZodISODate;
    priceUsd: z.ZodNumber;
    valueText: z.ZodString;
    valueUsd: z.ZodNumber;
}, z.core.$strip>;
type ValuationMarketCloseDefinition = z.infer<typeof ValuationMarketCloseSchemaDefinition>;
export interface ValuationMarketCloseSchemaInput extends z.input<typeof ValuationMarketCloseSchemaDefinition> {
}
/**
 * A closing share price and the market value it implies.
 *
 * @openapiSchema ValuationMarketClose
 * @contractShape valuation.market-close
 * @contractRole canonical
 */
export declare const ValuationMarketCloseSchema: z.ZodType<ValuationMarketCloseDefinition, ValuationMarketCloseSchemaInput>;
export type ValuationMarketClose = z.infer<typeof ValuationMarketCloseSchema>;
export {};
