// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AnnotationsSchema } from "../annotations/annotation.js";
import { ContentSchema } from "../content/content.js";
import { JsonValueSchema } from "../http/json-value.js";
const AudioContentSchemaDefinition = z.intersection(ContentSchema, z.object({
    _meta: z.record(z.string(), JsonValueSchema).optional(),
    annotations: AnnotationsSchema.optional(),
    data: z.string().optional(),
    mimeType: z.string().optional(),
}));
/**
 * @openapiSchema AudioContent
 * @contractShape audio.content
 * @contractRole canonical
 * @ownerModule audio/content.ts
 */
export const AudioContentSchema = AudioContentSchemaDefinition;
