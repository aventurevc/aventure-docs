// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityFilterSchema } from "./filter.js";
/**
 * Constraints on one independent entity-person association.
 *
 * @openapiSchema EntityPersonAssociationFilter
 * @contractShape entity.person-association-filter
 * @contractRole canonical
 */
export const EntityPersonAssociationFilterSchema = z.object({
    /** Constraints on the associated entity, including its exact names. */
    entityFilter: EntityFilterSchema.nullish(),
    /** Filter this association by whether it is current. */
    isCurrent: z.boolean().nullish(),
    /** Titles on this association. */
    personTitle: z.array(z.string()).optional(),
});
