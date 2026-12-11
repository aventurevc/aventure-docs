// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityListSchema } from "./list.js";
const PageResultEntityListSchemaDefinition = z.object({
    content: z.array(EntityListSchema),
    number: z.int(),
    size: z.int(),
    totalElements: z.number().int(),
    totalPages: z.int(),
});
/**
 * @openapiSchema PageResultEntityList
 * @contractShape entity.page-result-list
 * @contractRole canonical
 */
export const PageResultEntityListSchema = PageResultEntityListSchemaDefinition;
