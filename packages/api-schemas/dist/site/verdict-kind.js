// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const SiteVerdictKindSchemaKnownMembers = z.enum(["PARKED", "PERSONAL", "NO_ORGANIZATION"]);
/**
 * PARKED for a domain notice or hosting placeholder, PERSONAL for an individual's own site, or NO_ORGANIZATION for content without a named operator.
 *
 * @openapiSchema SiteVerdictKind
 * @standardProblemResponse
 * @contractShape site.verdict-kind
 * @contractRole canonical
 */
export const SiteVerdictKindSchema = Object.assign(z.union([SiteVerdictKindSchemaKnownMembers, z.string()]), { enum: SiteVerdictKindSchemaKnownMembers.enum });
