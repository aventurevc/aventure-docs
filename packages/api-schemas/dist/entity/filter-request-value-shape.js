// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const EntityFilterRequestValueShapeSchemaKnownMembers = z.enum([
    "ARRAY",
    "BOOLEAN",
    "INTEGER_RANGE_ARRAY",
    "DECIMAL_RANGE_ARRAY",
]);
/**
 * Kind of value this filter property takes in the request body.
 *
 * @openapiSchema EntityFilterRequestValueShape
 * @contractShape entity.filter-request-value-shape
 * @contractRole canonical
 */
export const EntityFilterRequestValueShapeSchema = Object.assign(z.union([EntityFilterRequestValueShapeSchemaKnownMembers, z.string()]), { enum: EntityFilterRequestValueShapeSchemaKnownMembers.enum });
