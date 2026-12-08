// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const IntRangeSchemaDefinition = z.object({
    /** Inclusive maximum integer. */
    max: z.int().nullish(),
    /** Inclusive minimum integer. */
    min: z.int().nullish(),
});
/**
 * Integer range for count-based filter criteria
 *
 * @openapiSchema IntRange
 * @contractShape int.range
 * @contractRole canonical
 */
export const IntRangeSchema = IntRangeSchemaDefinition;
