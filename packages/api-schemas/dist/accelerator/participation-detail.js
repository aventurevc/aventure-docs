// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const AcceleratorParticipationDetailSchemaDefinition = z.object({
    batch: z.string().min(1),
    program: z
        .string()
        .regex(/.*\S.*/)
        .nullish(),
});
/**
 * @openapiSchema AcceleratorParticipationDetail
 * @contractShape accelerator.participation-detail
 * @contractRole canonical
 */
export const AcceleratorParticipationDetailSchema = AcceleratorParticipationDetailSchemaDefinition;
