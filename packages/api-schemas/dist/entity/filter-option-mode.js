// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const EntityFilterOptionModeSchemaKnownMembers = z.enum(["TOP_RESULTS", "FULL_RESULTS"]);
/**
 * Filter option mode
 *
 * @openapiSchema EntityFilterOptionMode
 * @contractShape entity.filter-option-mode
 * @contractRole canonical
 */
export const EntityFilterOptionModeSchema = Object.assign(z.union([EntityFilterOptionModeSchemaKnownMembers, z.string()]), { enum: EntityFilterOptionModeSchemaKnownMembers.enum });
