// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const AlertTargetTypeSchemaKnownMembers = z.enum(["ENTITY", "SAVED_LIST", "SAVED_VIEW", "QUERY"]);
/**
 * Kind of subject an alert rule watches: one entity, a saved list, a saved view, or an ad-hoc query.
 *
 * @openapiSchema AlertTargetType
 * @contractShape alert.target-type
 * @contractRole canonical
 */
export const AlertTargetTypeSchema = Object.assign(z.union([AlertTargetTypeSchemaKnownMembers, z.string()]), { enum: AlertTargetTypeSchemaKnownMembers.enum });
