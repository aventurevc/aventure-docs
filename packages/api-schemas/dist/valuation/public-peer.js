// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ValuationPublicPeerSchemaDefinition = z.object({
    /** Entity id (UUID) */
    entityId: z.uuid(),
    /** What the compared company would be worth at this company's price to revenue. */
    impliedEquityValueUsd: z.number().nullish(),
    marketValueToRevenue: z.number(),
    name: z.string(),
    priceDate: z.iso.date(),
    revenueGrowthPct: z.number().nullish(),
    slug: z.string(),
    ticker: z.string(),
});
/**
 * A listed company with a recent share price and trailing annual revenue.
 *
 * @openapiSchema ValuationPublicPeer
 * @contractShape valuation.public-peer
 * @contractRole canonical
 */
export const ValuationPublicPeerSchema = ValuationPublicPeerSchemaDefinition;
