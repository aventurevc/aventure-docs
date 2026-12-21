// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const EnrichmentStateSchemaKnownMembers = z.enum(["OPEN", "ACTIVE", "RECENTLY_COMPLETED"]);
/**
 * OPEN when no active run or recent completion closes the record's request window; ACTIVE while a research run for the record is queued or running; RECENTLY_COMPLETED while a completed run's request window is still closed. Readers accept members they do not yet know
 *
 * @openapiSchema EnrichmentState
 * @contractShape enrichment.state
 * @contractRole canonical
 */
export const EnrichmentStateSchema = Object.assign(z.union([EnrichmentStateSchemaKnownMembers, z.string()]), { enum: EnrichmentStateSchemaKnownMembers.enum });
