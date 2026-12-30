// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { WriterGapReasonSchema } from "./gap-reason.js";
const WriterGapSchemaDefinition = z.object({
    /** Evidence claim numbers supporting the gap. Cite at least one for a CONFLICTING gap; omit this field when no claim supports a non-conflicting gap. */
    claim: z.array(z.int()),
    /** Why the gap is present. */
    reason: WriterGapReasonSchema,
    /** What is missing or unresolved. */
    statement: z.string(),
});
/**
 * A known evidence gap or conflict.
 *
 * @openapiSchema WriterGap
 * @contractShape writer.gap
 * @contractRole canonical
 */
export const WriterGapSchema = WriterGapSchemaDefinition;
