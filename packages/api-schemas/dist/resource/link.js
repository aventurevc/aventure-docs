// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AnnotationsSchema } from "../annotations/annotation.js";
import { ContentSchema } from "../content/content.js";
import { JsonValueSchema } from "../http/json-value.js";
const ResourceLinkSchemaDefinition = z.intersection(ContentSchema, z.object({
    _meta: z.record(z.string(), JsonValueSchema).optional(),
    annotations: AnnotationsSchema.optional(),
    description: z.string().optional(),
    mimeType: z.string().optional(),
    name: z.string().optional(),
    size: z.number().int().optional(),
    title: z.string().optional(),
    uri: z.string().optional(),
}));
/**
 * @openapiSchema ResourceLink
 * @contractShape resource.link
 * @contractRole canonical
 * @ownerModule resource/link.ts
 */
export const ResourceLinkSchema = ResourceLinkSchemaDefinition;
