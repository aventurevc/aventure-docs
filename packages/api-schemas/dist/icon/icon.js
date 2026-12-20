// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const IconSchemaDefinition = z.object({
    mimeType: z.string().optional(),
    sizes: z.array(z.string()).optional(),
    src: z.string().optional(),
    theme: z.string().optional(),
});
/**
 * @openapiSchema Icon
 * @contractShape icon.icon
 * @contractRole canonical
 * @ownerModule icon/icon.ts
 */
export const IconSchema = IconSchemaDefinition;
