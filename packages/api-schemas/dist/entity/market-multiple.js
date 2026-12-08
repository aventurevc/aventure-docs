// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityPeerMultipleSummarySchema } from "./peer-multiple-summary.js";
import { EntityPeerValuationSnapshotSchema } from "./peer-valuation-snapshot.js";
/**
 * Precomputed public market valuation and comparable-peer multiple benchmarks for an entity.
 *
 * @openapiSchema EntityMarketMultiple
 * @contractShape entity.market-multiple
 * @contractRole canonical
 */
export const EntityMarketMultipleSchema = z.object({
    /** Summary multiples and operating margins across self and comparablePeer companies. */
    peerGroup: EntityPeerMultipleSummarySchema.nullish(),
    /** Subject entity's own daily public market valuation when publicly quoted. */
    valuation: EntityPeerValuationSnapshotSchema.nullish(),
});
