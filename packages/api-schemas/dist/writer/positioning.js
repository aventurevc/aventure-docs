// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { WriterPositioningElementSchema } from "./positioning-element.js";
const WriterPositioningSchemaDefinition = z.object({
    /** Output claim numbers whose quotes support the decision; all cited claims must be assigned to its paragraph. */
    claim: z.array(z.int()),
    /** Positioning element decided by research. */
    element: WriterPositioningElementSchema,
    /** Position in plain words, adding no name, figure, date, or capability its cited claims' quotes lack. */
    statement: z.string(),
});
/**
 * One positioning decision and supporting claims.
 *
 * @openapiSchema WriterPositioning
 * @contractShape writer.positioning
 * @contractRole canonical
 */
export const WriterPositioningSchema = WriterPositioningSchemaDefinition;
