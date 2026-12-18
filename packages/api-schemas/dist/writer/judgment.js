// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const WriterJudgmentSchemaDefinition = z.object({
    /** Evidence claim numbers supporting the judgment. */
    claim: z.array(z.int()),
    /** The judgment in plain words. An answer or section judgment may rate, compare, or deduce, but adds no name, figure, date, event, cost, or cause its cited claims' quotes lack. */
    statement: z.string(),
});
/**
 * One sourced research judgment.
 *
 * @openapiSchema WriterJudgment
 * @contractShape writer.judgment
 * @contractRole canonical
 */
export const WriterJudgmentSchema = WriterJudgmentSchemaDefinition;
