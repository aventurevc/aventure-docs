// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * ISO-8601 timestamp range for temporal filters.
 *
 * @openapiSchema DateRange
 * @contractShape date.range
 * @contractRole canonical
 */
export const DateRangeSchema = z.object({
    /** Inclusive latest timestamp. */
    max: z.iso.datetime({ offset: true }).nullish(),
    /** Inclusive earliest timestamp. */
    min: z.iso.datetime({ offset: true }).nullish(),
});
