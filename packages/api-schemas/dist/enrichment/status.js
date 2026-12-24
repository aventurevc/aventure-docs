// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EnrichmentStateSchema } from "./state.js";
const EnrichmentStatusSchemaDefinition = z.object({
    /** Caller-facing status; promises a notification only for the caller's own active run. Null while open */
    message: z.string().nullish(),
    /** When the record accepts a new request; null while it is open or while the covering run is still queued or running */
    resetAt: z.iso.datetime({ offset: true }).nullish(),
    /** Whether the record's research request window is open */
    state: EnrichmentStateSchema,
});
/**
 * The record's research request-window status; billing eligibility is checked separately
 *
 * @openapiSchema EnrichmentStatus
 * @contractShape enrichment.status
 * @contractRole canonical
 */
export const EnrichmentStatusSchema = EnrichmentStatusSchemaDefinition;
