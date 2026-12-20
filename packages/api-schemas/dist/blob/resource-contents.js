// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { JsonValueSchema } from "../http/json-value.js";
const BlobResourceContentsSchemaDefinition = z.object({
    _meta: z.record(z.string(), JsonValueSchema).optional(),
    blob: z.string().optional(),
    mimeType: z.string().optional(),
    uri: z.string().optional(),
});
/**
 * @openapiSchema BlobResourceContents
 * @contractShape blob.resource-contents
 * @contractRole canonical
 * @ownerModule blob/resource-contents.ts
 */
export const BlobResourceContentsSchema = BlobResourceContentsSchemaDefinition;
