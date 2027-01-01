// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Exactly one of entityId or personId is set; ids only, no name fields. Resolve display names with GET /v1/entities/{entityId} or GET /v1/people/{personId}.
 *
 * @openapiSchema EntityPersonOwner
 * @standardProblemResponse
 * @contractShape entity.person-owner
 * @contractRole canonical
 */
export const EntityPersonOwnerSchema = z.object({
    /** Owning entity id; set only when personId is absent. */
    entityId: z.uuid().nullish(),
    /** Owning person id; set only when entityId is absent. */
    personId: z.uuid().nullish(),
});
