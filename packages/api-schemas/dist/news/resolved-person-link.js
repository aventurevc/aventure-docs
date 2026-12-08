// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { NewsMatchStatusSchema } from "./match-status.js";
/**
 * Resolved person mention in news content - hyperlink to a person detected in article text
 *
 * @openapiSchema NewsResolvedPersonLink
 * @contractShape news.resolved-person-link
 * @contractRole canonical
 */
export const NewsResolvedPersonLinkSchema = z.object({
    createdAt: z.iso.datetime({ offset: true }),
    href: z.string().nullish(),
    matchStatus: NewsMatchStatusSchema.nullish(),
    mention: z.string().nullish(),
    /** Person id (UUID) */
    personId: z.uuid(),
    /** Lowercase URL slug that identifies the record. */
    slug: z
        .string()
        .regex(/^[a-z0-9_-]+$/)
        .max(255)
        .nullish(),
    updatedAt: z.iso.datetime({ offset: true }),
});
