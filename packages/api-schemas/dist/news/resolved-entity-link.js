// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityTypeSchema } from "../entity/type.js";
import { NewsMatchStatusSchema } from "./match-status.js";
/**
 * Resolved entity mention in news content - hyperlink to an entity detected in article text
 *
 * @openapiSchema NewsResolvedEntityLink
 * @contractShape news.resolved-entity-link
 * @contractRole canonical
 */
export const NewsResolvedEntityLinkSchema = z.object({
    createdAt: z.iso.datetime({ offset: true }),
    /** Entity id (UUID) */
    entityId: z.uuid(),
    href: z.string().nullish(),
    /** True when href links to this entity's aVenture page; false when the entity has no page to link to. */
    internal: z.boolean(),
    matchStatus: NewsMatchStatusSchema.nullish(),
    mention: z.string().nullish(),
    /** Lowercase URL slug that identifies the record. */
    slug: z
        .string()
        .regex(/^[a-z0-9_-]+$/)
        .max(255)
        .nullish(),
    typeRecord: EntityTypeSchema.nullish(),
    updatedAt: z.iso.datetime({ offset: true }),
});
