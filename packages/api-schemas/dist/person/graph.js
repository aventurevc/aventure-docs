// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PersonGraphCareerContextSchema } from "./graph-career-context.js";
import { PersonGraphCoInvestorSchema } from "./graph-co-investor.js";
/**
 * Precomputed professional-graph document for one person: career context per associated entity (entity facts, recent news, colleagues, similar entities with key people), plus co-investors. Lists are capped and pre-ranked server-side; the response is the display order. The graph is computed ahead of time; member names, images, and slugs are filled in from current person records when you read it. computedAt is null only when the graph has not been computed yet.
 *
 * @openapiSchema PersonGraph
 * @contractShape person.graph
 * @contractRole canonical
 */
export const PersonGraphSchema = z.object({
    /** One entry per entity the person holds or held an association with, current first */
    careerContext: z.array(PersonGraphCareerContextSchema),
    /** People who participated in the same fundraise transactions or invested in the same companies, ranked by overlap count and recency */
    coInvestor: z.array(PersonGraphCoInvestorSchema),
    /** Instant the document was materialized; null only when no document exists yet and an asynchronous recompute has been requested */
    computedAt: z.iso.datetime({ offset: true }).nullish(),
});
