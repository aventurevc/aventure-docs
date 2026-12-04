// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ImageVariantSchema } from "../image/variant.js";
import { PublicationRelationSchema } from "./relation.js";
import { PublicationTypeSchema } from "./type.js";
const PublicationSchemaDefinition = z.object({
    /** Canonical URL when known. */
    canonicalUrl: z.string().nullish(),
    /** Stable content id scoped by contentType. */
    contentId: z.string(),
    /** Public content source type. */
    contentType: PublicationTypeSchema,
    /** Publication row creation instant when known. */
    createdAt: z.iso.datetime({ offset: true }).nullish(),
    /** Publication or source activity instant when known. */
    publishedAt: z.iso.datetime({ offset: true }).nullish(),
    /** How this content relates to the requested owner. */
    relation: PublicationRelationSchema.nullish(),
    /** CDN URL of a stored screenshot of this content card's exact primary URL. Available for any publication type; absent until a capture is stored. */
    screenshotUrl: z.string().nullish(),
    /** Verified variants of screenshotUrl's exact master path; null means unknown, an empty array means known-empty. Use the master when absent or empty. */
    screenshotVariant: z.array(ImageVariantSchema).nullish(),
    /** Registrable source domain when known. */
    sourceDomain: z.string().nullish(),
    /** Publication, platform owner, or source label. */
    sourceName: z.string().nullish(),
    /** Short summary or excerpt when known. */
    summary: z.string().nullish(),
    /** Human title or best available display label. webPage rows restate the page URL when the crawl captured no label; renderers may humanize that fallback. */
    title: z.string(),
    /** Single canonical topic key (web-crawl section or news-event topic) or source category (repository language, or GitHub for a profile or a repository without one); null while the source awaits classification. */
    topic: z.string().nullish(),
    /** Publication row update instant when known. */
    updatedAt: z.iso.datetime({ offset: true }).nullish(),
    /** Primary URL for this content card. */
    url: z.string().nullish(),
    /** Best-effort content year used by the year filter. */
    year: z.int().nullish(),
});
/**
 * Canonical public content card across news, blog posts, social posts, repositories, websites, pages, and research papers.
 *
 * @openapiSchema Publication
 * @endpoint GET /v1/content
 * @endpoint GET /v1/entities/lookup-exact
 * @endpoint GET /v1/search/link
 * @endpoint GET /v1/entities/{entityId}
 * @endpoint GET /v1/entities/{entityId}/investors
 * @endpoint GET /v1/search/link/jobs/{jobId}
 * @endpoint GET /v1/search/shared/{id}
 * @endpoint GET /v1/search/shared/slug/{slug}
 * @endpoint POST /v1/content/search
 * @endpoint POST /v1/entities/lookup-batch
 * @endpoint POST /v1/entities/lookup-matches
 * @endpoint POST /v1/entities/search
 * @endpoint POST /v1/search
 * @endpoint POST /v1/search/shared
 * @usedBySchema EntityDetailSchema
 * @usedBySchema PagePublicationSchema
 * @contractShape publication.publication
 * @contractRole canonical
 */
export const PublicationSchema = PublicationSchemaDefinition;
//# sourceMappingURL=publication.js.map