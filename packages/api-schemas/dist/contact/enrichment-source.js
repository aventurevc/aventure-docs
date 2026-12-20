// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ContactEnrichmentSourceTypeSchema } from "./enrichment-source-type.js";
import { McpServerPresetSchema } from "../mcp/server-preset.js";
const ContactEnrichmentSourceSchemaDefinition = z.object({
    /** Human-readable label to display for this enrichment source */
    displayName: z.string(),
    /** Known provider preset backing this source */
    preset: McpServerPresetSchema,
    /** True when this source can run immediately without signing in first */
    ready: z.boolean(),
    /** Connected user server key when sourceType is user-owned; absent for built-in */
    serverKey: z.string().nullish(),
    /** Whether this source uses aVenture's built-in Treg or the user's own server */
    sourceType: ContactEnrichmentSourceTypeSchema,
});
/**
 * One built-in or user-connected provider for person contact enrichment.
 *
 * @openapiSchema ContactEnrichmentSource
 * @contractShape contact.enrichment-source
 * @contractRole canonical
 */
export const ContactEnrichmentSourceSchema = ContactEnrichmentSourceSchemaDefinition;
