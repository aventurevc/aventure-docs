// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PageableObjectSchema } from "../pageable/object.js";
import { PersonSimilarityResultSchema } from "./similarity-result.js";
import { SortObjectSchema } from "../sort/object.js";
const PagePersonSimilarityResultSchemaDefinition = z.object({
    content: z.array(PersonSimilarityResultSchema).optional(),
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
 * @openapiSchema PagePersonSimilarityResult
 * @contractShape person.page-similarity-result
 * @contractRole canonical
 * @ownerModule person/page-similarity-result.ts
 */
export const PagePersonSimilarityResultSchema = PagePersonSimilarityResultSchemaDefinition;
