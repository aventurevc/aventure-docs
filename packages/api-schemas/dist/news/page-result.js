// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { NewsSchema } from "./news.js";
const PageResultNewsSchemaDefinition = z.object({
    content: z.array(NewsSchema),
    number: z.int(),
    size: z.int(),
    totalElements: z.number().int(),
    totalPages: z.int(),
});
/**
 * @openapiSchema PageResultNews
 * @contractShape news.page-result
 * @contractRole canonical
 */
export const PageResultNewsSchema = PageResultNewsSchemaDefinition;
