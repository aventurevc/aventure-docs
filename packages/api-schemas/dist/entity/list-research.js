// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityAcceleratorParticipationSchema } from "./accelerator-participation.js";
import { EntityResearchDetailSchema } from "./research-detail.js";
const EntityListResearchSchemaDefinition = z.object({
    /** Accelerator programs the entity took part in, derived from its accelerator research records */
    acceleratorParticipation: z.array(EntityAcceleratorParticipationSchema),
    /** Structured research details the caller is allowed to see */
    detail: z.array(EntityResearchDetailSchema),
});
/**
 * Research findings included in each entity list row, without snippet text.
 *
 * @openapiSchema EntityListResearch
 * @contractShape entity.list-research
 * @contractRole canonical
 */
export const EntityListResearchSchema = EntityListResearchSchemaDefinition;
