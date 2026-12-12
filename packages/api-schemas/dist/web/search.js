// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { SearchAccountingReceiptSchema } from "../search/accounting-receipt.js";
import { SearchAiOverviewSchema } from "../search/ai-overview.js";
import { SearchAnswerBoxSchema } from "../search/answer-box.js";
import { SearchHitSchema } from "../search/hit.js";
import { SearchInlineImageSchema } from "../search/inline-image.js";
import { SearchKnowledgeGraphSchema } from "../search/knowledge-graph.js";
import { SearchRelatedQuestionSchema } from "../search/related-question.js";
import { SearchSchema } from "../search/search.js";
import { SearchSportsResultSchema } from "../search/sports-result.js";
import { SourceDocumentListSchema } from "../source/document-list.js";
const WebSearchSchemaDefinition = z.object({
    /** Accounting identity of this caller's admitted search work, not historical shared-cache spend */
    accountingReceipt: SearchAccountingReceiptSchema.nullish(),
    /** Google's AI Overview: returned whenever Google answers inline or its deferred overview is stored (fetched by this or an earlier search that set `deferredAiOverview`); null when Google produced none or no such fetch stored its deferred overview */
    aiOverview: SearchAiOverviewSchema.nullish(),
    /** Google's direct answer box; null when the page shows none */
    answerBox: SearchAnswerBoxSchema.nullish(),
    /** Stored record, metadata only, of the page this web search fetched */
    document: SourceDocumentListSchema,
    /** Images Google shows with their source pages; null when none are shown */
    inlineImage: z.array(SearchInlineImageSchema).nullish(),
    /** Google's knowledge panel; null when the page shows none */
    knowledgeGraph: SearchKnowledgeGraphSchema.nullish(),
    /** Google's "People also ask" questions; null when the page shows none */
    relatedQuestion: z.array(SearchRelatedQuestionSchema).nullish(),
    /** Google's related searches; null when the page shows none */
    relatedSearch: z.array(z.string()).nullish(),
    /** Normalized result items in provider rank order */
    result: z.array(SearchHitSchema),
    /** Web search request represented by this result */
    search: SearchSchema,
    /** The different query Google searched, when it rewrites the request */
    showingResultsFor: z.string().nullish(),
    /** Google's spelling correction, when supplied */
    spellingFix: z.string().nullish(),
    /** Google's game spotlight; null when the page shows none */
    sportsResult: SearchSportsResultSchema.nullish(),
});
/**
 * Live web search result with its backing source-document row and normalized items
 *
 * @openapiSchema WebSearch
 * @contractShape web.search
 * @contractRole canonical
 */
export const WebSearchSchema = WebSearchSchemaDefinition;
