// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ContactEnrichmentSourceTypeSchemaKnownMembers = z.enum([
    "MANAGED_TREG",
    "USER_TREG",
    "USER_APOLLO",
]);
/**
 * MANAGED_TREG runs on aVenture's built-in Treg account; USER_TREG and USER_APOLLO run on the caller's own connected MCP server.
 *
 * @openapiSchema ContactEnrichmentSourceType
 * @contractShape contact.enrichment-source-type
 * @contractRole canonical
 */
export const ContactEnrichmentSourceTypeSchema = Object.assign(z.union([ContactEnrichmentSourceTypeSchemaKnownMembers, z.string()]), { enum: ContactEnrichmentSourceTypeSchemaKnownMembers.enum });
