// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ValuationMarketCloseSchema } from "./market-close.js";
/**
 * Share price times the latest reported share count. A private valuation usually counts every share the company could issue, so the two are close but not the same measure.
 *
 * @openapiSchema ValuationMarketHistory
 * @contractShape valuation.market-history
 * @contractRole canonical
 */
export const ValuationMarketHistorySchema = z.object({
    /** Oldest first: every trading day of the last year, one a week before that, and nothing from before the latest stock split. */
    close: z.array(ValuationMarketCloseSchema),
    /** Date of the first public share sale, when it is on record. */
    listedOn: z.iso.date().nullish(),
    sharesAsOf: z.iso.date().nullish(),
    /** The share count behind the market value. For a foreign company listed through depositary shares, it counts those shares, not the company's ordinary shares. */
    sharesOutstanding: z.number(),
    ticker: z.string(),
});
