// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PersonSimilarityOriginSchemaKnownMembers = z.enum(["precomputed", "live"]);
/**
 * Provenance origin for a similar-person result row.
 *
 * @openapiSchema PersonSimilarityOrigin
 * @contractShape person.similarity-origin
 * @contractRole canonical
 */
export const PersonSimilarityOriginSchema = Object.assign(z.union([PersonSimilarityOriginSchemaKnownMembers, z.string()]), { enum: PersonSimilarityOriginSchemaKnownMembers.enum });
