// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ValuationMarketCloseSchemaDefinition = z.object({
    date: z.iso.date(),
    priceUsd: z.number(),
    /** The value as it should read, such as $5.75B. */
    valueText: z.string(),
    valueUsd: z.number(),
});
/**
 * A closing share price and the market value it implies.
 *
 * @openapiSchema ValuationMarketClose
 * @contractShape valuation.market-close
 * @contractRole canonical
 */
export const ValuationMarketCloseSchema = ValuationMarketCloseSchemaDefinition;
