// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AlertEventSchema } from "./event.js";
const AlertEventSliceSchemaDefinition = z.object({
    /** Matched alert events in this keyset slice. */
    event: z.array(AlertEventSchema),
    /** Whether more alert events exist after this slice. */
    hasMore: z.boolean(),
    /** Opaque cursor encoding (createdAt, id) for the next slice when hasMore is true. */
    nextCursor: z.string().nullish(),
});
/**
 * Keyset-paginated slice of matched alert events (O(1) limit + 1 traversal without COUNT(*)).
 *
 * @openapiSchema AlertEventSlice
 * @contractShape alert.event-slice
 * @contractRole canonical
 */
export const AlertEventSliceSchema = AlertEventSliceSchemaDefinition;
