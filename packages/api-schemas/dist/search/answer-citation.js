// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { SearchEvidenceSourceSchema } from "./evidence-source.js";
const SearchAnswerCitationSchemaDefinition = z.object({
    /** Entity the evidence is about. */
    entityId: z.uuid(),
    /** Record that owns the cited evidence. */
    source: SearchEvidenceSourceSchema,
    /** Entity id for `entityRecord`, snippet or news article id from `passage`, person id for `personRecord`, the recorded round id for `fundraiseTransaction`, or the page URL for `webProfile`. */
    sourceId: z.string(),
});
/**
 * One piece of evidence an answer cites, by its owning record.
 *
 * @openapiSchema SearchAnswerCitation
 * @contractShape search.answer-citation
 * @contractRole canonical
 */
export const SearchAnswerCitationSchema = SearchAnswerCitationSchemaDefinition;
