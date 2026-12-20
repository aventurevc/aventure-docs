// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { JsonValueSchema } from "../http/json-value.js";
const TextResourceContentsSchemaDefinition = z.object({
    _meta: z.record(z.string(), JsonValueSchema).optional(),
    mimeType: z.string().optional(),
    text: z.string().optional(),
    uri: z.string().optional(),
});
/**
 * @openapiSchema TextResourceContents
 * @contractShape text.resource-contents
 * @contractRole canonical
 * @ownerModule text/resource-contents.ts
 */
export const TextResourceContentsSchema = TextResourceContentsSchemaDefinition;
