// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityTagSchema } from "../entity/tag.js";
import { PageableObjectSchema } from "../pageable/object.js";
import { SortObjectSchema } from "../sort/object.js";
import { StandardizedClassificationSchema } from "../standardized/classification.js";
const PageClassificationSchemaDefinition = z.object({
    content: z.array(z.union([EntityTagSchema, StandardizedClassificationSchema])).optional(),
    empty: z.boolean().optional(),
    first: z.boolean().optional(),
    last: z.boolean().optional(),
    number: z.int().optional(),
    numberOfElements: z.int().optional(),
    pageable: PageableObjectSchema.optional(),
    size: z.int().optional(),
    sort: SortObjectSchema.optional(),
    totalElements: z.number().int().optional(),
    totalPages: z.int().optional(),
});
/**
 * @openapiSchema PageClassification
 * @contractShape classification.page
 * @contractRole canonical
 * @ownerModule classification/page.ts
 */
export const PageClassificationSchema = PageClassificationSchemaDefinition;
