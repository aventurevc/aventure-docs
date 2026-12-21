// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const SavedListNewsMembershipSchemaDefinition = z.object({
    /** News IDs included in the saved-list membership mutation */
    newsId: z.array(z.int()).min(1).max(200),
});
/**
 * Canonical saved-list news membership payload.
 *
 * @openapiSchema SavedListNewsMembership
 * @contractShape saved.list-news-membership
 * @contractRole canonical
 */
export const SavedListNewsMembershipSchema = SavedListNewsMembershipSchemaDefinition;
