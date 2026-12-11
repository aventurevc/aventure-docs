// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityRelationshipSchema } from "./relationship.js";
import { PageableObjectSchema } from "../pageable/object.js";
import { SortObjectSchema } from "../sort/object.js";
const PageEntityRelationshipSchemaDefinition = z.object({
    content: z.array(EntityRelationshipSchema).optional(),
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
 * @openapiSchema PageEntityRelationship
 * @contractShape entity.page-relationship
 * @contractRole canonical
 * @ownerModule entity/page-relationship.ts
 */
export const PageEntityRelationshipSchema = PageEntityRelationshipSchemaDefinition;
