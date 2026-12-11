// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AlertSchema } from "./alert.js";
const AlertSliceSchemaDefinition = z.object({
    /** Alert rules in this keyset slice. */
    alert: z.array(AlertSchema),
    /** Whether more alert rules exist after this slice. */
    hasMore: z.boolean(),
    /** Opaque cursor to pass as cursor on the next request when hasMore is true. */
    nextCursor: z.string().nullish(),
});
/**
 * Keyset-paginated slice of the caller's alert rules ordered newest first.
 *
 * @openapiSchema AlertSlice
 * @contractShape alert.slice
 * @contractRole canonical
 */
export const AlertSliceSchema = AlertSliceSchemaDefinition;
