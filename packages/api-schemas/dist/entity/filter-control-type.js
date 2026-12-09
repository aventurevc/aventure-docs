// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const EntityFilterControlTypeSchemaKnownMembers = z.enum([
    "checkbox",
    "range",
    "currencyRange",
    "dateRange",
]);
/**
 * Kind of control to draw for this filter
 *
 * @openapiSchema EntityFilterControlType
 * @contractShape entity.filter-control-type
 * @contractRole canonical
 */
export const EntityFilterControlTypeSchema = Object.assign(z.union([EntityFilterControlTypeSchemaKnownMembers, z.string()]), { enum: EntityFilterControlTypeSchemaKnownMembers.enum });
