// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ContactEnrichmentOutcomeSchemaKnownMembers = z.enum(["MATCHED", "NO_MATCH", "UNAVAILABLE"]);
/**
 * MATCHED returned a corroborated contact, NO_MATCH found no corroborated contact, and UNAVAILABLE withheld the result because the person is suppressed.
 *
 * @openapiSchema ContactEnrichmentOutcome
 * @contractShape contact.enrichment-outcome
 * @contractRole canonical
 */
export const ContactEnrichmentOutcomeSchema = Object.assign(z.union([ContactEnrichmentOutcomeSchemaKnownMembers, z.string()]), { enum: ContactEnrichmentOutcomeSchemaKnownMembers.enum });
