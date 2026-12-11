// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AlertMatchScopeSchema } from "./match-scope.js";
const AlertMatchReasonSchemaDefinition = z.object({
    /** Match scope that produced this event (DIRECT, COMPETITOR, or SEMANTIC_SIMILAR). */
    matchKind: AlertMatchScopeSchema,
    /** Normalized relationship type (such as competitor, competingProductService, or comparablePeer) when matchKind is COMPETITOR. */
    relationshipType: z.string().nullish(),
    /** Watched seed entity UUID when expanded via COMPETITOR or SEMANTIC_SIMILAR; null for direct/query matches. */
    seedEntityId: z.uuid().nullish(),
    /** Cosine or composite similarity score (0.0 to 1.0) when matched via SEMANTIC_SIMILAR or semanticQuery percolation. */
    similarityScore: z.number().nullish(),
});
/**
 * Structured explanation of why an alert rule matched a subject event.
 *
 * @openapiSchema AlertMatchReason
 * @contractShape alert.match-reason
 * @contractRole canonical
 */
export const AlertMatchReasonSchema = AlertMatchReasonSchemaDefinition;
