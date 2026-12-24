// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ValuationChapterKindSchema } from "./chapter-kind.js";
const ValuationChapterSchemaDefinition = z.object({
    detail: z.string(),
    /** First day this part is about. */
    from: z.iso.date(),
    headline: z.string(),
    kind: ValuationChapterKindSchema,
    title: z.string(),
    /** Last day this part is about. */
    to: z.iso.date(),
});
/**
 * One part of the story, with the part of the timeline it is about.
 *
 * @openapiSchema ValuationChapter
 * @contractShape valuation.chapter
 * @contractRole canonical
 */
export const ValuationChapterSchema = ValuationChapterSchemaDefinition;
