// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const HarnessTaskStepFixedFieldSchemaDefinition = z.object({
    /** JSON field path. */
    path: z.string(),
    /** Fixed string value required for this step. */
    value: z.string(),
});
/**
 * One fixed JSON field value required by a pinned conditional plan-body step.
 *
 * @openapiSchema HarnessTaskStepFixedField
 * @contractShape harness.task-step-fixed-field
 * @contractRole canonical
 */
export const HarnessTaskStepFixedFieldSchema = HarnessTaskStepFixedFieldSchemaDefinition;
