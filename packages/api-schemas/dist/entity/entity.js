// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityImageSchema } from "./image.js";
import { EntityNameAliasEntityAliasTypeSchema } from "./name-alias-entity-alias-type.js";
import { EntitySitemapSchema } from "./sitemap.js";
import { EntityTypeSchema } from "./type.js";
/**
 * Core fields of an entity: identity, names, status, image, and source details. An entity is our umbrella record for organizations such as companies, funds, investment firms and investors, accelerators, nonprofits, and government agencies, plus products and services connected to those organizations. Nested as .core inside EntityList for default list reads and EntityDetail for detail reads.
 *
 * @openapiSchema Entity
 * @endpoint GET /v1/entities/brand
 * @endpoint GET /v1/entities/lookup-exact
 * @endpoint GET /v1/people/lookup-exact
 * @endpoint GET /v1/search/link
 * @endpoint GET /v1/entities/{entityId}
 * @endpoint GET /v1/entities/{entityId}/acquisitions
 * @endpoint GET /v1/entities/{entityId}/acquisitions/{relationshipId}
 * @endpoint GET /v1/entities/{entityId}/competitors
 * @endpoint GET /v1/entities/{entityId}/fundraise-rounds
 * @endpoint GET /v1/entities/{entityId}/fundraise-rounds/{fundraiseRoundId}
 * @endpoint GET /v1/entities/{entityId}/investments
 * @endpoint GET /v1/entities/{entityId}/investor-activity
 * @endpoint GET /v1/entities/{entityId}/investors
 * @endpoint GET /v1/entities/{entityId}/investors/people
 * @endpoint GET /v1/entities/{entityId}/product-services
 * @endpoint GET /v1/entities/{entityId}/relationships
 * @endpoint GET /v1/entities/{entityId}/research
 * @endpoint GET /v1/entities/{entityId}/similar
 * @endpoint GET /v1/entities/{entityId}/similar/summary
 * @endpoint GET /v1/entities/relationships/{relationshipId}
 * @endpoint GET /v1/entities/search/jobs/{jobId}
 * @endpoint GET /v1/lookup/jobs/{jobId}
 * @endpoint GET /v1/news/{newsId}/related-entities
 * @endpoint GET /v1/people/{personId}
 * @endpoint GET /v1/people/{personId}/graph
 * @endpoint GET /v1/people/{personId}/investments
 * @endpoint GET /v1/people/{personId}/investor-activity
 * @endpoint GET /v1/research/runs/{runId}
 * @endpoint GET /v1/search/link/jobs/{jobId}
 * @endpoint GET /v1/search/shared/{id}
 * @endpoint GET /v1/search/shared/slug/{slug}
 * @endpoint POST /v1/entities/lookup-batch
 * @endpoint POST /v1/entities/lookup-matches
 * @endpoint POST /v1/entities/search
 * @endpoint POST /v1/lookup/mentions
 * @endpoint POST /v1/people/lookup-batch
 * @endpoint POST /v1/search
 * @endpoint POST /v1/search/natural/entities
 * @endpoint POST /v1/search/natural/people
 * @endpoint POST /v1/search/shared
 * @usedBySchema EntityAcceleratorParticipationSchema
 * @usedBySchema EntityAcquisitionSchema
 * @usedBySchema EntityBrandSchema
 * @usedBySchema EntityComparisonSignalsSchema
 * @usedBySchema EntityCompetitorGroupSchema
 * @usedBySchema EntityCompetitorLandscapeSchema
 * @usedBySchema EntityDetailSchema
 * @usedBySchema EntityFundraiseTransactionEntitySchema
 * @usedBySchema EntityListSchema
 * @usedBySchema EntityProductServiceCatalogSchema
 * @usedBySchema EntityProductServiceOfferingSchema
 * @usedBySchema EntityProviderSchema
 * @usedBySchema EntityRelatedCompetitorBridgeSchema
 * @usedBySchema EntityRelatedCompetitorSchema
 * @usedBySchema EntityRelationshipSchema
 * @usedBySchema EntitySimilaritySummarySchema
 * @usedBySchema HarnessRunDetailSchema
 * @usedBySchema InvestorPortfolioRecipientSchema
 * @usedBySchema PageEntitySchema
 * @usedBySchema PersonGraphCoInvestorSchema
 * @usedBySchema PersonInvestedCompanySchema
 * @usedBySchema SearchJudgmentSchema
 * @contractShape entity.entity
 * @contractRole canonical
 */
export const EntitySchema = z.object({
    /** Default currency code (ISO 4217) */
    defaultCurrency: z.string().nullish(),
    /** Year the entity was founded */
    foundedYear: z.int().nullish(),
    /** Unique entity identifier */
    id: z.uuid(),
    /** Logo and monogram image metadata */
    image: EntityImageSchema,
    /** Provenance-grounded last-modified watermark (schema.org dateModified). Advances only when a real, consumer-meaningful data point changes via a recorded provenance event — never on timestamp-only writes, migrations, or index refreshes. Pairs with createdAt (dateCreated) and grounds the sitemap lastmod. */
    lastModifiedAt: z.iso.datetime({ offset: true }).nullish(),
    /** All names this entity has been known by — current alternates, DBAs, former names, and rebrand-source identities. Naming history (e.g. `Metaphor Systems` for the current `Exa` entity) lives here; never as a separate relationship type or `formerName` field. */
    nameAlias: z.array(EntityNameAliasEntityAliasTypeSchema),
    /** Resolved display brand name */
    nameBrand: z.string(),
    /** Registered legal name */
    nameLegal: z.string().nullish(),
    /** Current operating status. Use Acquired Subsidiary when the entity was acquired and still operates; use Closed (Acquihire) when the entity was acquired for its team and shut down, rendering like Closed everywhere; use Acquired only when it is terminal, folded, or closed. */
    operatingStatus: z.string().nullish(),
    /** Stable, immutable public handle (e.g. `eV1StGXR8Z5a`). Never changes once assigned, unlike the slug. Null on responses that do not include it and on older records not yet given a handle. */
    publicId: z
        .string()
        .regex(/^e[0-9A-Za-z]{11}$/)
        .nullish(),
    /** Absolute public profile URL on the aVenture front-end, e.g. `https://aventure.vc/non-profits/{slug}`, derived from the typeRecord's canonical route family. Null when the route needs relationship context or the record has no direct public SSR route (Business Line, Organization, Product, Service, or a non-public slug). EntityDetail.publicUrl resolves Business Line parent context. A Product/Service has no standalone page: it is addressed only as `{providerPublicUrl}/products-services/{slug}` under its provider, because its slug is unique only per provider; the sitemap-urls slot paths already emit those child routes. */
    publicUrl: z.string().nullish(),
    /** Which of the entity's profile pages exist and are listed in the sitemap; set on entity list rows and sitemap reads, null elsewhere. */
    sitemap: EntitySitemapSchema.nullish(),
    /** URL-safe identifier */
    slug: z
        .string()
        .regex(/^[a-z0-9_-]+$/)
        .max(255),
    /** Entity type classification */
    typeRecord: EntityTypeSchema,
    /** Last modification timestamp */
    updatedAt: z.iso.datetime({ offset: true }).nullish(),
});
//# sourceMappingURL=entity.js.map