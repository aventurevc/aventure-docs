// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ContactEnrichmentStateSchemaKnownMembers = z.enum([
    "OPTED_OUT",
    "PLAN_REQUIRED",
    "CONNECT_REQUIRED",
    "AUTHORIZATION_REQUIRED",
    "READY",
]);
/**
 * Eligibility state for person contact enrichment on a person profile.
 *
 * @openapiSchema ContactEnrichmentState
 * @contractShape contact.enrichment-state
 * @contractRole canonical
 */
export const ContactEnrichmentStateSchema = Object.assign(z.union([ContactEnrichmentStateSchemaKnownMembers, z.string()]), { enum: ContactEnrichmentStateSchemaKnownMembers.enum });
