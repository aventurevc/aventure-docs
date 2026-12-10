// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityFundraiseTransactionEntitySchema } from "../entity/fundraise-transaction-entity.js";
import { ExternalSocialPostPermalinkSchema } from "./social-post-permalink.js";
/**
 * Externally-authored social post as a list row: permalink, author, title, publication time, a short excerpt, and the followed company it is about.
 *
 * @openapiSchema ExternalSocialPostList
 * @contractShape external.social-post-list
 * @contractRole canonical
 */
export const ExternalSocialPostListSchema = z.object({
    /** Post author handle or display name when known. */
    author: z.string().nullish(),
    /** The followed company the post is about; absent when not served. */
    entity: EntityFundraiseTransactionEntitySchema.nullish(),
    /** First 280 characters of the captured post body, or of its summary when no body was captured. */
    excerpt: z.string().nullish(),
    /** UUID of a social media post written outside aVenture */
    id: z.uuid(),
    /** Canonical permalink identity for this external social post. */
    permalink: ExternalSocialPostPermalinkSchema,
    /** Post publish instant. */
    publishedAt: z.iso.datetime({ offset: true }),
    /** Post title or first-line excerpt when known. */
    title: z.string().nullish(),
});
