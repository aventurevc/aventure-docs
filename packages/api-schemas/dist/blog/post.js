// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { BlogPostTypeSchema } from "./post-type.js";
import { EntityPersonOwnerSchema } from "../entity/person-owner.js";
const BlogPostSchemaDefinition = z.object({
    /** Blog-post author when discovered by ingest */
    author: z.string().nullish(),
    createdAt: z.iso.datetime({ offset: true }),
    /** Stable external feed/item identifier when available */
    externalId: z.string().nullish(),
    /** UUID of a link to an external blog article collected during research */
    id: z.uuid(),
    isCurrent: z.boolean(),
    /** Last time ingest fetched or summarized this blog-post URL */
    lastFetchedAt: z.iso.datetime({ offset: true }).nullish(),
    /** Entities mentioned in the blog-post body, excluding the owner */
    mentionedEntityId: z.array(z.uuid()),
    /** People mentioned in the blog-post body, excluding the owner */
    mentionedPersonId: z.array(z.uuid()),
    /** Owning record, nested ids only: owner.entityId or owner.personId — exactly one is set. */
    owner: EntityPersonOwnerSchema,
    publishedAt: z.iso.datetime({ offset: true }).nullish(),
    /** Short generated summary of the post */
    summary: z.string().nullish(),
    /** Timestamp when summary was last generated */
    summaryGeneratedAt: z.iso.datetime({ offset: true }).nullish(),
    title: z.string().nullish(),
    /** Nullable Library topic key the article classifier assigned: funding, product, partnership, acquisition, leadership, legal, research, financials, careers, blog, or press. Rows classified before that classifier may still carry a web-crawl section key. */
    topic: z.string().nullish(),
    type: BlogPostTypeSchema,
    updatedAt: z.iso.datetime({ offset: true }),
    url: z.string(),
});
/**
 * A blog post published by exactly one entity or person and collected during research. It is not an aVenture blog article.
 *
 * @openapiSchema BlogPost
 * @contractShape blog.post
 * @contractRole canonical
 */
export const BlogPostSchema = BlogPostSchemaDefinition;
