// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const LookupSourceKindSchemaKnownMembers = z.enum(["ARTICLE", "POST", "PROFILE", "DOCUMENT"]);
/**
 * What a lookup's source is, so a client names it while it loads: a news article, a LinkedIn or X post, a supplied profile, or the caller's own captured document named in the request body. An unknown future kind reads as a generic source.
 *
 * @openapiSchema LookupSourceKind
 * @contractShape lookup.source-kind
 * @contractRole canonical
 */
export const LookupSourceKindSchema = Object.assign(z.union([LookupSourceKindSchemaKnownMembers, z.string()]), { enum: LookupSourceKindSchemaKnownMembers.enum });
