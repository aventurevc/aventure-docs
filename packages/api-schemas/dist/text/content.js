// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AnnotationsSchema } from "../annotations/annotation.js";
import { ContentSchema } from "../content/content.js";
import { JsonValueSchema } from "../http/json-value.js";
const TextContentSchemaDefinition = z.intersection(ContentSchema, z.object({
    _meta: z.record(z.string(), JsonValueSchema).optional(),
    annotations: AnnotationsSchema.optional(),
    text: z.string().optional(),
}));
/**
 * @openapiSchema TextContent
 * @contractShape text.content
 * @contractRole canonical
 * @ownerModule text/content.ts
 */
export const TextContentSchema = TextContentSchemaDefinition;
