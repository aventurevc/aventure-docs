// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { SortObjectSchema } from "../sort/object.js";
/**
 * @openapiSchema PageableObject
 * @contractShape pageable.object
 * @contractRole canonical
 * @ownerModule pageable/object.ts
 */
export const PageableObjectSchema = z.object({
    offset: z.number().int().optional(),
    paged: z.boolean().optional(),
    pageNumber: z.int().optional(),
    pageSize: z.int().optional(),
    sort: SortObjectSchema.optional(),
    unpaged: z.boolean().optional(),
});
