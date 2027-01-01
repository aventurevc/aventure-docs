// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityPersonOwnerSchema } from "../entity/person-owner.js";
/**
 * Latest change in a saved view's number of results between two checks, with the records that newly match and those that no longer match.
 *
 * @openapiSchema SavedViewChange
 * @contractShape saved.view-change
 * @contractRole canonical
 */
export const SavedViewChangeSchema = z.object({
    /** Records that newly match, at most 12; resolve display names with GET /v1/entities/{entityId} or GET /v1/people/{personId} */
    added: z.array(EntityPersonOwnerSchema),
    /** Number of records the saved view matched when the change was found */
    count: z.int(),
    /** When the change was found */
    foundAt: z.iso.datetime({ offset: true }),
    /** When the earlier check the change is measured from ran */
    previousCheckedAt: z.iso.datetime({ offset: true }),
    /** Number of records the saved view matched at the earlier check */
    previousCount: z.int(),
    /** Records that no longer match, at most 12 */
    removed: z.array(EntityPersonOwnerSchema),
});
