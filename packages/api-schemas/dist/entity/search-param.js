// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PageParamSchema } from "../pagination/page-param.js";
export const ENTITY_SEARCH_ENDPOINT = "/v1/entities/search";
/**
 * Request-side query params for `POST /v1/entities/search`.
 *
 * Generated from inline OpenAPI query parameters published by the backend controller.
 *
 * @endpoint POST /v1/entities/search
 * @contractShape entity.search-param
 * @contractRole canonical
 */
export const EntitySearchParamSchema = PageParamSchema.extend({
    /** Set true on a public list search to limit research to card metrics without changing browse eligibility or other list fields. Ignored for private reads, semanticQuery, countOnly=true, or directoryBrowse=true. Unsupported with includeFullDetail=true. */
    cardResearch: z.boolean().optional(),
    /** Return totalElements with empty content. With private visibility and backlog filters, without semanticQuery, 5001 means at least that many; lower totals are exact. The page empty flag describes content, not matches. Unsupported with cursor or includeFullDetail=true. */
    countOnly: z.boolean().optional(),
    /** Opaque entity cursor; reuse filters and sort. Cursor is unsupported with countOnly; semanticQuery depends on the endpoint. */
    cursor: z.string().optional(),
    /** Require the US company, investment firm, or fund browse criteria. */
    directoryBrowse: z.boolean().optional(),
    /** Set true to return each match as a company detail search record instead of the list row: the headquarters address, the first 5 people (most recently updated association first), and the first 5 news articles (newest first). Full lists: GET /v1/entities/{entityId}/addresses, GET /v1/entities/{entityId}/people, and GET /v1/news?owner.entityId=. */
    includeFullDetail: z.boolean().optional(),
    /** Send false for the public view, which leaves out hidden and off-sitemap records. Omit it for your account's default view, which includes them when your account has private-visibility authority. Sending true answers 403 without that authority. */
    includePrivate: z.boolean().optional(),
    /** Allow generated monogram logos in results. */
    permitMonogram: z.boolean().optional(),
});
