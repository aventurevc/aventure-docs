// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PageParamSchema } from "../pagination/page-param.js";
export const NEWS_ENDPOINT = "/v1/news";
/**
 * Request-side query params for `GET /v1/news`.
 *
 * Generated from inline OpenAPI query parameters published by the backend controller.
 *
 * @endpoint GET /v1/news
 * @contractShape news.param
 * @contractRole canonical
 */
export const NewsParamSchema = PageParamSchema.extend({
    /** News category slug to include or exclude. */
    category: z.string().optional(),
    /** Exclude one news article by id. */
    excludeId: z.int().optional(),
    /** Send false when only the articles matter: the answer then leaves out totalElements and totalPages, and last still says whether another page follows. Counting a category reads every article it holds. Only supported on the standard list without owner or preset. */
    includeTotal: z.boolean().default(true).optional(),
    /** Return only these news article ids. */
    newsId: z.array(z.int()).max(200).optional(),
    /** Owning entity id; set only when personId is absent. */
    "owner.entityId": z.uuid().optional(),
    /** Owning person id; set only when entityId is absent. */
    "owner.personId": z.uuid().optional(),
    /** Send preset=recent once, without brackets, for a diverse selection of the newest articles from followed publishers. Articles sharing a URL, company, or person may be omitted. Only category, excludeId, page, and size are supported; leave sort blank or omit it. Page size defaults to 12 and larger sizes are capped there. The feed can end before the reported total. */
    preset: z.enum(["recent"]).optional(),
    /** Earliest publication date, inclusive. */
    publishedAfter: z.iso.date().optional(),
    /** Latest publication date, inclusive. */
    publishedBefore: z.iso.date().optional(),
    /** Full-text news search term. */
    search: z.string().optional(),
});
