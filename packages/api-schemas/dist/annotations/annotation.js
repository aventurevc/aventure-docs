// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * @openapiSchema Annotations
 * @contractShape annotations.annotation
 * @contractRole canonical
 * @ownerModule annotations/annotation.ts
 */
export const AnnotationsSchema = z.object({
    audience: z.array(z.enum(["user", "assistant"])).optional(),
    lastModified: z.string().optional(),
    priority: z.number().optional(),
});
