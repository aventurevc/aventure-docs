// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Ready-to-read sentences about a comparison with listed companies.
 *
 * @openapiSchema ValuationComparisonStory
 * @contractShape valuation.comparison-story
 * @contractRole canonical
 */
export const ValuationComparisonStorySchema = z.object({
    detail: z.string(),
    headline: z.string(),
    /** What the figures are and what they do not show. */
    note: z.string(),
});
