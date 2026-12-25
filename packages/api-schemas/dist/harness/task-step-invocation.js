// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { HarnessTaskStepFixedFieldSchema } from "./task-step-fixed-field.js";
import { HarnessTaskStepInvocationFormatSchema } from "./task-step-invocation-format.js";
/**
 * Step-specific CLI invocation, selected request media type, permitted alternative formats, and optional JSON payload template derived when step and format selection are proved; null when unproved or bare cliCommand alone applies.
 *
 * @openapiSchema HarnessTaskStepInvocation
 * @contractShape harness.task-step-invocation
 * @contractRole canonical
 */
export const HarnessTaskStepInvocationSchema = z.object({
    /** Additional permitted request formats when several formats satisfy this step's task contract; empty when only the primary format applies. */
    alternative: z.array(HarnessTaskStepInvocationFormatSchema).optional(),
    /** Body field paths admitted by this task for the primary request format. */
    bodyPath: z.array(z.string()).optional(),
    /** Primary runnable CLI command for this step using only required placeholders, never inventing selectors or disallowed formats. */
    command: z.string(),
    /** Selected request media type for this primary invocation when the step fixes or narrows request content type. */
    contentType: z.string().nullish(),
    /** Fixed JSON field values required by a pinned conditional plan-body step. */
    fixedBodyField: z.array(HarnessTaskStepFixedFieldSchema).optional(),
    /** Minimal JSON payload template for a pinned conditional plan-body step. */
    jsonTemplate: z.string().nullish(),
    /** Concise step-specific file-path or operand note for the primary invocation. */
    note: z.string().nullish(),
    /** Minimal required body field paths for the primary request format. */
    requiredBodyPath: z.array(z.string()).optional(),
    /** Row leaf paths required in each array item when a conditional plan-body step sends its anchor array. */
    requiredRowPath: z.array(z.string()).optional(),
});
