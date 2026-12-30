// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { HarnessTaskWriteGuidanceSchema } from "./task-write-guidance.js";
const HarnessTaskWriteGuidanceEntrySchemaDefinition = z.object({
    /** Stable guidance catalog id referenced by step writeGuidanceId. */
    id: z.string(),
    /** Expectation, body keys, type catalog, rejections, override, and method. */
    writeGuidance: HarnessTaskWriteGuidanceSchema,
});
/**
 * Shared prose write-guidance definition referenced by id from compact plan steps.
 *
 * @openapiSchema HarnessTaskWriteGuidanceEntry
 * @contractShape harness.task-write-guidance-entry
 * @contractRole canonical
 */
export const HarnessTaskWriteGuidanceEntrySchema = HarnessTaskWriteGuidanceEntrySchemaDefinition;
