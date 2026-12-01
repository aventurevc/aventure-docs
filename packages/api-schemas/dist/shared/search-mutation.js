// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const SharedSearchMutationSchemaDefinition = z.object({
    /** Stable sharing UUID generated once and reused across retries. */
    id: z.uuid().nullish(),
    /** Plain-English query to run against public records and publish. */
    query: z.string().max(2000).nullish(),
    /** entity.searchRequestId of the federated search response the sharing page showed. When that search was signed in, asked this query (ignoring case), and its shareable answer is kept, the share publishes exactly that answer without searching again; otherwise it runs the default public search. A search whose answer is not stored yet makes the share wait briefly when shareReceipt proves it was accepted; if it is still absent the share answers a retryable 503 that charges nothing and may be repeated unchanged, with Retry-After only when a whole second of the receipt's window remains. A replacement requires it and never searches: a missing or expired kept answer is refused. */
    searchRequestId: z.uuid().nullish(),
    /** The top-level shareReceipt of that same federated search response, sent unchanged beside entity.searchRequestId. With it, a share sent before the search's answer is stored waits for it until the receipt's own cutoff; without a valid one an answer not yet stored is not waited for. Never mint or alter one. */
    shareReceipt: z.string().max(512).nullish(),
});
/**
 * Publish a query under a stable client UUID; retries return the same saved answer.
 *
 * @openapiSchema SharedSearchMutation
 * @endpoint POST /v1/search/shared
 * @contractShape shared.search-mutation
 * @contractRole canonical
 */
export const SharedSearchMutationSchema = SharedSearchMutationSchemaDefinition;
//# sourceMappingURL=search-mutation.js.map