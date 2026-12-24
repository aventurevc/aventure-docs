// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ValuationHistorySchema } from "../valuation/history.js";
import { ValuationMosaicRoundSchema } from "../valuation/mosaic-round.js";
import { ValuationPublicEquivalentSchema } from "../valuation/public-equivalent.js";
const EntityValuationMosaicSchemaDefinition = z.object({
    computedAt: z.iso.datetime({ offset: true }),
    /** Entity id (UUID) */
    entityId: z.uuid(),
    /** The company's value over time, ready to chart and read. Absent when no value can be drawn, when the history is truncated, or when the served policy has no settings for it. */
    history: ValuationHistorySchema.nullish(),
    /** Policy version used for the estimates, absent when none is served. */
    policyRevision: z.int().nullish(),
    publicEquivalent: ValuationPublicEquivalentSchema.nullish(),
    round: z.array(ValuationMosaicRoundSchema),
    /** True when more round or valuation records exist than can be read for this request. Only valuations reported directly for the oldest 500 funding events are returned; no estimates or listed-company comparison are included. */
    roundHistoryTruncated: z.boolean().nullish(),
});
/**
 * Funding-round valuations and a separate comparison with listed companies.
 *
 * @openapiSchema EntityValuationMosaic
 * @contractShape entity.valuation-mosaic
 * @contractRole canonical
 */
export const EntityValuationMosaicSchema = EntityValuationMosaicSchemaDefinition;
