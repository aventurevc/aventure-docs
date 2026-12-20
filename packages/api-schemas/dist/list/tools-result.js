// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { JsonValueSchema } from "../http/json-value.js";
import { ToolSchema } from "../tool/tool.js";
const ListToolsResultSchemaDefinition = z.object({
    _meta: z.record(z.string(), JsonValueSchema).optional(),
    nextCursor: z.string().optional(),
    tools: z.array(ToolSchema).optional(),
});
/**
 * @openapiSchema ListToolsResult
 * @contractShape list.tools-result
 * @contractRole canonical
 * @ownerModule list/tools-result.ts
 */
export const ListToolsResultSchema = ListToolsResultSchemaDefinition;
