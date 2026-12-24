// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ValuationHistorySampleSchemaDefinition = z.object({
    date: z.iso.date(),
    highUsd: z.number(),
    lowUsd: z.number(),
    valueUsd: z.number(),
});
/**
 * A filled-in value and its likely range on one day.
 *
 * @openapiSchema ValuationHistorySample
 * @contractShape valuation.history-sample
 * @contractRole canonical
 */
export const ValuationHistorySampleSchema = ValuationHistorySampleSchemaDefinition;
