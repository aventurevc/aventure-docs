// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const AlertMatchScopeSchemaKnownMembers = z.enum(["DIRECT", "COMPETITOR", "SEMANTIC_SIMILAR"]);
/**
 * Expansion scope for an alert rule: DIRECT matches the watched target itself, COMPETITOR expands across normalized competitor relationships, and SEMANTIC_SIMILAR expands across precomputed semantically similar entities.
 *
 * @openapiSchema AlertMatchScope
 * @contractShape alert.match-scope
 * @contractRole canonical
 */
export const AlertMatchScopeSchema = Object.assign(z.union([AlertMatchScopeSchemaKnownMembers, z.string()]), { enum: AlertMatchScopeSchemaKnownMembers.enum });
