// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AudioContentSchema } from "../audio/content.js";
import { EmbeddedResourceSchema } from "../embedded/resource.js";
import { JsonValueSchema } from "../http/json-value.js";
import { ImageContentSchema } from "../image/content.js";
import { ResourceLinkSchema } from "../resource/link.js";
import { TextContentSchema } from "../text/content.js";
const CallToolResultSchemaDefinition = z.object({
    _meta: z.record(z.string(), JsonValueSchema).optional(),
    content: z
        .array(z.union([
        AudioContentSchema,
        EmbeddedResourceSchema,
        ImageContentSchema,
        ResourceLinkSchema,
        TextContentSchema,
    ]))
        .optional(),
    isError: z.boolean().optional(),
    structuredContent: JsonValueSchema.optional(),
});
/**
 * @openapiSchema CallToolResult
 * @contractShape call.tool-result
 * @contractRole canonical
 * @ownerModule call/tool-result.ts
 */
export const CallToolResultSchema = CallToolResultSchemaDefinition;
