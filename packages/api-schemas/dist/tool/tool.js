// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { JsonValueSchema } from "../http/json-value.js";
import { IconSchema } from "../icon/icon.js";
import { ToolAnnotationsSchema } from "./annotations.js";
const ToolSchemaDefinition = z.object({
    _meta: z.record(z.string(), JsonValueSchema).optional(),
    annotations: ToolAnnotationsSchema.optional(),
    description: z.string().optional(),
    icons: z.array(IconSchema).optional(),
    inputSchema: z.record(z.string(), JsonValueSchema).optional(),
    name: z.string().optional(),
    outputSchema: z.record(z.string(), JsonValueSchema).optional(),
    title: z.string().optional(),
});
/**
 * @openapiSchema Tool
 * @contractShape tool.tool
 * @contractRole canonical
 * @ownerModule tool/tool.ts
 */
export const ToolSchema = ToolSchemaDefinition;
