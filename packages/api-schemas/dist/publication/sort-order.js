// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PublicationSortFieldSchema } from "./sort-field.js";
const PublicationSortOrderSchemaDefinition = z.object({
    /** Sort descending when true and ascending when false. */
    descending: z.boolean(),
    /** Publication field to sort by. */
    field: PublicationSortFieldSchema,
});
/**
 * A sort term for selecting Library screenshots.
 *
 * @openapiSchema PublicationSortOrder
 * @contractShape publication.sort-order
 * @contractRole canonical
 */
export const PublicationSortOrderSchema = PublicationSortOrderSchemaDefinition;
