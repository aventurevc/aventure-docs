// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const HarnessTaskStepInvocationFormatSchemaDefinition = z.object({
    /** Body field paths admitted by this task in this request format. */
    bodyPath: z.array(z.string()).optional(),
    /** Complete CLI command for this permitted request media type. */
    command: z.string(),
    /** Request media type this permitted variant sends. */
    contentType: z.string(),
    /** Format-specific file-path guidance for this permitted variant. */
    note: z.string().nullish(),
    /** Minimal required body field paths for this request format. */
    requiredBodyPath: z.array(z.string()).optional(),
});
/**
 * One permitted request-format variant and its admitted body paths for a proved step.
 *
 * @openapiSchema HarnessTaskStepInvocationFormat
 * @contractShape harness.task-step-invocation-format
 * @contractRole canonical
 */
export const HarnessTaskStepInvocationFormatSchema = HarnessTaskStepInvocationFormatSchemaDefinition;
