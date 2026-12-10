// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const SavedListSchemaDefinition = z.object({
    /** Saved list creation timestamp */
    createdAt: z.iso.datetime({ offset: true }),
    description: z.string().max(255).nullish(),
    /** Entity count */
    entityCount: z.int(),
    /** Entity IDs included in the saved list */
    entityId: z.array(z.uuid()).max(200),
    /** Saved list ID */
    id: z.int(),
    /** News count */
    newsCount: z.int().optional(),
    /** News IDs included in the saved list */
    newsId: z.array(z.int()).max(200).optional(),
    /** Person count */
    personCount: z.int(),
    /** Person IDs included in the saved list */
    personId: z.array(z.uuid()).max(200),
    /** Title */
    title: z.string().min(1).max(100),
    /** Saved list update timestamp */
    updatedAt: z.iso.datetime({ offset: true }),
});
/**
 * Canonical saved-list resource with entity, person, and news membership state.
 *
 * @openapiSchema SavedList
 * @contractShape saved.list
 * @contractRole canonical
 */
export const SavedListSchema = SavedListSchemaDefinition;
