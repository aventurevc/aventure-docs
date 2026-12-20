// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { JsonValueSchema } from "../http/json-value.js";
const CallToolSchemaDefinition = z.object({
    _meta: z.record(z.string(), JsonValueSchema).optional(),
    arguments: z.record(z.string(), JsonValueSchema).optional(),
    name: z.string().optional(),
});
/**
 * @openapiSchema CallToolRequest
 * @contractShape call.tool
 * @contractRole canonical
 * @ownerModule call/tool.ts
 */
export const CallToolSchema = CallToolSchemaDefinition;
