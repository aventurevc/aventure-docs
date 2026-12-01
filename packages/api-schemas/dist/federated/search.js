// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityDetailSchema } from "../entity/detail.js";
import { FederatedSearchProvenanceSchema } from "./search-provenance.js";
import { FederatedSearchSectionSchema } from "./search-section.js";
import { NaturalSearchResultSchema } from "../natural/search-result.js";
import { NewsEntityMentionSchema } from "../news/entity-mention.js";
import { PageResultNewsSchema } from "../pagination/schemas.js";
import { PersonDetailSchema } from "../person/detail.js";
import { PersonNaturalSearchResultSchema } from "../person/natural-search-result.js";
import { SearchNarrowingSchema } from "../search/narrowing.js";
import { SearchQualifierSchema } from "../search/qualifier.js";
const FederatedSearchSchemaDefinition = z.object({
    /** Canonical entity natural-search result. */
    entity: NaturalSearchResultSchema,
    /** Public detail for Product/Service rows on the entity result page, in search rank order. Other entity types are not hydrated. */
    entityDetail: z.array(EntityDetailSchema),
    /** Questions that narrow a broad company-category search with structured entityFilter fragments; null when the search is not broad category discovery, nothing would narrow it, or the questions missed their time budget (provenance.narrowingUnavailable). */
    narrowing: SearchNarrowingSchema.nullish(),
    /** Page of news results from keyword search. */
    news: PageResultNewsSchema,
    /** Public entities each news row on the page links to, in news page order; a row with no public entity link has no entry. */
    newsEntityMention: z.array(NewsEntityMentionSchema),
    /** Canonical person natural-search result. */
    person: PersonNaturalSearchResultSchema,
    /** Public detail for people on the person result page, in search rank order, with at most two public entity associations per person and their stored profile links; person address enrichment is omitted. */
    personDetail: z.array(PersonDetailSchema),
    /** Whether people lead this page: the query names a person, a web-found person's profile shows, or the query asks for people by a search catalog people term. */
    personLead: z.boolean(),
    /** Requested and executed strategy for each search scope. */
    provenance: FederatedSearchProvenanceSchema,
    /** Deprecated: read narrowing instead; served unchanged until clients stop reading it. A prompt with rewritten queries offered beside a broad query's results, from the search catalog revision the search read; null when no qualifier rule matches. */
    qualifier: SearchQualifierSchema.nullish(),
    /** Result sections from most to least relevant. People lead when `personLead` is true and come last otherwise. An executed entity type scope leads only when all its expanded types select one section. Remaining sections follow their best entity row's rank, then missing sections follow in Companies, Other Organizations, Products and Services, Investment Firms, Funds order. Legacy company and investor aggregates are not emitted. */
    section: z.array(FederatedSearchSectionSchema).optional(),
    /** Signed proof that this signed-in JSON search's shareable answer was accepted for storage. Send it unchanged as the top-level shareReceipt beside entity.searchRequestId when sharing, so a share sent at once waits for the answer to be stored instead of being refused. It proves neither storage nor any right to publish. Present only on this response, never on a stored or shared answer. */
    shareReceipt: z.string().nullish(),
});
/**
 * Combined entity, person, and news search results, each from that record type's own search, with the search method used for each.
 *
 * @openapiSchema FederatedSearch
 * @endpoint GET /v1/search/link
 * @endpoint GET /v1/search/link/jobs/{jobId}
 * @endpoint GET /v1/search/shared/{id}
 * @endpoint GET /v1/search/shared/slug/{slug}
 * @endpoint POST /v1/search
 * @endpoint POST /v1/search/shared
 * @usedBySchema LinkSearchSchema
 * @usedBySchema SharedSearchSchema
 * @contractShape federated.search
 * @contractRole canonical
 */
export const FederatedSearchSchema = FederatedSearchSchemaDefinition;
//# sourceMappingURL=search.js.map