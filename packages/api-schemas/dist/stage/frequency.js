// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const StageFrequencySchemaDefinition = z.object({
    count: z.int(),
    stage: z.string(),
});
/**
 * Equity stage computed from each round's calculatedRoundLabel, with how many deals reached it, most frequent first.
 *
 * @openapiSchema StageFrequency
 * @contractShape stage.frequency
 * @contractRole canonical
 */
export const StageFrequencySchema = StageFrequencySchemaDefinition;
