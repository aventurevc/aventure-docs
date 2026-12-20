// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * @openapiSchema ToolAnnotations
 * @contractShape tool.annotations
 * @contractRole canonical
 * @ownerModule tool/annotations.ts
 */
export const ToolAnnotationsSchema = z.object({
    destructiveHint: z.boolean().optional(),
    idempotentHint: z.boolean().optional(),
    openWorldHint: z.boolean().optional(),
    readOnlyHint: z.boolean().optional(),
    returnDirect: z.boolean().optional(),
    title: z.string().optional(),
});
