// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AnnotationsSchema } from "../annotations/annotation.js";
import { BlobResourceContentsSchema } from "../blob/resource-contents.js";
import { ContentSchema } from "../content/content.js";
import { JsonValueSchema } from "../http/json-value.js";
import { TextResourceContentsSchema } from "../text/resource-contents.js";
const EmbeddedResourceSchemaDefinition = z.intersection(ContentSchema, z.object({
    _meta: z.record(z.string(), JsonValueSchema).optional(),
    annotations: AnnotationsSchema.optional(),
    resource: z.union([BlobResourceContentsSchema, TextResourceContentsSchema]).optional(),
}));
/**
 * @openapiSchema EmbeddedResource
 * @contractShape embedded.resource
 * @contractRole canonical
 * @ownerModule embedded/resource.ts
 */
export const EmbeddedResourceSchema = EmbeddedResourceSchemaDefinition;
