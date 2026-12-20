// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ContactEnrichmentMutationSchemaDefinition = z.object({
    /** Key of the caller's own connected Treg or Apollo MCP server to use */
    serverKey: z.string().nullish(),
    /** True to force aVenture's built-in white-label Treg instead of a user server */
    useManaged: z.boolean().nullish(),
});
/**
 * Optional provider choice for person contact enrichment. Omit both fields to use the caller's connected Treg or Apollo server first, then built-in Treg.
 *
 * @openapiSchema ContactEnrichmentMutation
 * @contractShape contact.enrichment-mutation
 * @contractRole canonical
 */
export const ContactEnrichmentMutationSchema = ContactEnrichmentMutationSchemaDefinition;
