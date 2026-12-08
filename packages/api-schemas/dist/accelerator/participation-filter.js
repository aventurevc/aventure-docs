// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { AcceleratorParticipationDetailSchema } from "./participation-detail.js";
const AcceleratorParticipationFilterSchemaDefinition = z.object({
    /** Exact accelerator entity ID. */
    acceleratorEntityId: z.uuid(),
    /** Exact program and batch; null program matches no subprogram. */
    detail: AcceleratorParticipationDetailSchema,
});
/**
 * @openapiSchema AcceleratorParticipationFilter
 * @contractShape accelerator.participation-filter
 * @contractRole canonical
 */
export const AcceleratorParticipationFilterSchema = AcceleratorParticipationFilterSchemaDefinition;
