// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PageableObjectSchema } from "../pageable/object.js";
import { PersonSchema } from "./person.js";
import { SortObjectSchema } from "../sort/object.js";
const PagePersonSchemaDefinition = z.object({
    content: z.array(PersonSchema).optional(),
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
 * @openapiSchema PagePerson
 * @contractShape person.page
 * @contractRole canonical
 * @ownerModule person/page.ts
 */
export const PagePersonSchema = PagePersonSchemaDefinition;
