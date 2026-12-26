// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityListSchema } from "../entity/list.js";
import { PageResultEntityListSchema } from "../entity/page-result-list.js";
import { EntitySimilarityResultSchema } from "../entity/similarity-result.js";
import { SearchAnswerSchema } from "../search/answer.js";
import { SearchDiscoveryFilingSchema } from "../search/discovery-filing.js";
import { SearchInterpretationSchema } from "../search/interpretation.js";
import { SearchInvestmentSchema } from "../search/investment.js";
import { SearchJudgmentSchema } from "../search/judgment.js";
import { SearchPassageSchema } from "../search/passage.js";
const NaturalSearchResultSchemaDefinition = z.object({
    /** Written answer grounded in the subject, peer, and result records and the passages; null unless the request asks for the `synthesis` layer. */
    answer: SearchAnswerSchema.nullish(),
    /** Discovered companies this caller filed and their research runs. */
    filing: z.array(SearchDiscoveryFilingSchema).nullish(),
    /** Distinct terminal entities hidden from the measured bounded candidate recall after other filters matched. Null when suppression was disabled or not measured; this is not a directory-wide total. Acquired subsidiaries are not terminal. */
    hiddenNonOperatingCount: z.number().int().nullish(),
    /** Structured interpretation used to run the entity list query. */
    interpretation: SearchInterpretationSchema,
    /** Recorded investment participation supporting investor discovery. Each row keeps its entity or personal investor, portfolio company, transaction attribution, and query-matched offering evidence. Empty for other question intents. */
    investment: z.array(SearchInvestmentSchema),
    /** Entity IDs added during follow-up discovery on this stored page. */
    joinedEntityId: z.array(z.uuid()).nullish(),
    /** Judged rows of the `result` page for a competitor, market, or provider question: the same entities in the same order, each with its judged probability. Empty for other questions. */
    judgment: z.array(SearchJudgmentSchema),
    /** Passages that best answer the question, ranked by score; empty unless the request asks for the `passage` layer. */
    passage: z.array(SearchPassageSchema),
    /** Curated competitors of the single subject entity for `peer` questions; semantic look-alikes are the result page. Empty otherwise. */
    peer: z.array(EntitySimilarityResultSchema),
    /** True on a streamed `settled` or `revised` page while a company found for this search is still being looked up or filed and may add a row, even once `pendingWebQuery` is empty. Null otherwise, and always on `complete` and in JSON responses. */
    pendingFiling: z.boolean().nullish(),
    /** Web searches for this question not yet stored; their evidence joins a later request. Empty without the `web` layer. */
    pendingWebQuery: z.array(z.string()),
    /** Whether this search is mainly about people; set only on entity events in the stream. */
    personLead: z.boolean(),
    /** Page of matching entities. */
    result: PageResultEntityListSchema,
    /** Id of this search's stored record. Null when the search was not recorded. */
    searchRequestId: z.uuid().nullish(),
    /** Entities the question is about, one per resolved subject name, in query order; empty when the question names none or none resolves. */
    subject: z.array(EntityListSchema),
});
/**
 * Result of an entity search: how the query was interpreted, and the resulting page of entities.
 *
 * @openapiSchema NaturalSearchResult
 * @contractShape natural.search-result
 * @contractRole canonical
 */
export const NaturalSearchResultSchema = NaturalSearchResultSchemaDefinition;
