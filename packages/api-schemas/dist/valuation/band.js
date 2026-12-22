// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Valuation or multiple percentiles. The outer percentiles require enough observations.
 *
 * @openapiSchema ValuationBand
 * @contractShape valuation.band
 * @contractRole canonical
 */
export const ValuationBandSchema = z.object({
    p1: z.number().nullish(),
    p10: z.number(),
    p25: z.number(),
    p5: z.number().nullish(),
    p50: z.number(),
    p75: z.number(),
    p90: z.number(),
    p95: z.number().nullish(),
    p99: z.number().nullish(),
});
