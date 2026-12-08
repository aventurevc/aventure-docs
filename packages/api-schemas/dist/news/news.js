// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { NewsTitleMentionSchema } from "./title-mention.js";
/**
 * A news article, as returned by news lists and the entity.news.published webhook.
 *
 * @openapiSchema News
 * @contractShape news.news
 * @contractRole canonical
 */
export const NewsSchema = z.object({
    author: z.string().nullish(),
    category: z.string().nullish(),
    createdAt: z.iso.datetime({ offset: true }).nullish(),
    /** Article summary from the source publication feed; null means the feed supplied no description (expected absence, not an error) — full text is NewsDetail.content */
    excerpt: z.string().nullish(),
    externalNewsArticle: z.boolean().nullish(),
    /** Identifier of a news article */
    id: z.int(),
    newsImageThumbnail: z.string().nullish(),
    /** Canonical article URL after host and tracking-parameter normalization. */
    newsUrlOriginal: z.string().nullish(),
    publication: z.string().nullish(),
    publishedAt: z.iso.datetime({ offset: true }).nullish(),
    /** Lowercase URL slug that identifies the record. */
    slug: z
        .string()
        .regex(/^[a-z0-9_-]+$/)
        .max(255)
        .nullish(),
    /** Article headline; the headline field is title */
    title: z.string(),
    /** Sorted, non-overlapping UTF-16 ranges of linked public records' current names in title; empty when none match. */
    titleMention: z.array(NewsTitleMentionSchema).optional(),
    updatedAt: z.iso.datetime({ offset: true }).nullish(),
});
