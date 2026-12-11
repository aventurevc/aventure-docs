// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const AlertEventDetailSchemaDefinition = z.object({
    /** Display name of the matched entity when known. */
    entityName: z.string().nullish(),
    /** Canonical slug of the matched entity when known. */
    entitySlug: z.string().nullish(),
    /** Short headline describing the matched change. */
    headline: z.string().nullish(),
    /** Originating source table or channel that emitted the change. */
    sourceTable: z.string().nullish(),
    /** Optional concise summary of the matched item. */
    summary: z.string().nullish(),
    /** Optional canonical source or public URL for the matched item. */
    url: z.string().nullish(),
});
/**
 * Typed summary fields describing the underlying entity, news article, funding round, or social post that triggered an alert event.
 *
 * @openapiSchema AlertEventDetail
 * @contractShape alert.event-detail
 * @contractRole canonical
 */
export const AlertEventDetailSchema = AlertEventDetailSchemaDefinition;
