// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { FederatedSearchRejectionSchema } from "./search-rejection.js";
import { SearchModeExecutionSchema } from "../search/mode-execution.js";
const FederatedSearchProvenanceSchemaDefinition = z.object({
    /** True when synthesis was requested but the answer model was temporarily unavailable (an upstream outage, open circuit, full concurrency limit, or expired deadline), so the entity scope carries no answer while every scope's rows returned, or when the answer check refused every paragraph the answer model drafted, so the answer has no paragraph. Retrying the same query may succeed. */
    answerUnavailable: z.boolean(),
    /** Search method requested and used for entities. */
    entity: SearchModeExecutionSchema,
    /** Scopes whose required named subjects could not be resolved, or whose optional sources or candidate judgments did not all complete. Returned rows remain usable but the requested population is incomplete, so this response must not be cached as final. Clarifying the named subjects or retrying may complete these scopes. */
    incompleteScope: z.array(z.enum(["entity", "person", "news"])).optional(),
    /** True when narrowing questions were eligible but missed their time budget or their read failed, so narrowing is null. Rows are unaffected and the search is not incomplete; retrying may ask them. */
    narrowingUnavailable: z.boolean().optional(),
    /** Search method requested and used for news. */
    news: SearchModeExecutionSchema,
    /** Search method requested and used for people. */
    person: SearchModeExecutionSchema,
    /** Scopes that rejected the query as unsearchable and returned an empty page while the other scopes ran; empty when every scope ran. */
    rejection: z.array(FederatedSearchRejectionSchema),
    /** Scopes whose search was temporarily unavailable (an upstream outage, open circuit, full concurrency limit, or expired deadline) and returned an empty page while the other scopes ran; empty when every scope ran. Retrying the same query may succeed, unlike a rejection. */
    unavailable: z.array(z.enum(["entity", "person", "news"])),
    /** True when a live web search was refused for billing, because the caller's web searches are used up or their account does not cover one, so web results are missing or partial. Returned rows remain usable, and this alone never marks a scope incomplete. Retrying does not help until the caller has web searches again. */
    webBillingRefused: z.boolean().optional(),
});
/**
 * Requested and executed search strategy for every federated scope.
 *
 * @openapiSchema FederatedSearchProvenance
 * @contractShape federated.search-provenance
 * @contractRole canonical
 */
export const FederatedSearchProvenanceSchema = FederatedSearchProvenanceSchemaDefinition;
