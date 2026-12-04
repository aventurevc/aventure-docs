import { z } from "zod/v4";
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
export declare const EntitySchema: z.ZodObject<{
    defaultCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    foundedYear: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    id: z.ZodUUID;
    image: z.ZodType<{
        hasOwnLogo?: boolean | null | undefined;
        isMonogram: boolean;
        logo?: string | null | undefined;
        logoSquare?: string | null | undefined;
        logoSquareHash?: string | null | undefined;
        logoSquareVariant?: {
            contentType: string;
            height: number;
            path: string;
            width: number;
        }[] | null | undefined;
        logoVariant?: {
            contentType: string;
            height: number;
            path: string;
            width: number;
        }[] | null | undefined;
    }, import("./image.ts").EntityImageSchemaInput, z.core.$ZodTypeInternals<{
        hasOwnLogo?: boolean | null | undefined;
        isMonogram: boolean;
        logo?: string | null | undefined;
        logoSquare?: string | null | undefined;
        logoSquareHash?: string | null | undefined;
        logoSquareVariant?: {
            contentType: string;
            height: number;
            path: string;
            width: number;
        }[] | null | undefined;
        logoVariant?: {
            contentType: string;
            height: number;
            path: string;
            width: number;
        }[] | null | undefined;
    }, import("./image.ts").EntityImageSchemaInput>>;
    lastModifiedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    nameAlias: z.ZodArray<z.ZodObject<{
        displayable: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        name: z.ZodString;
        type: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            alternativeDba: "alternativeDba";
            relatedLegal: "relatedLegal";
        }>>>;
    }, z.core.$strip>>;
    nameBrand: z.ZodString;
    nameLegal: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    operatingStatus: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    publicId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    publicUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    sitemap: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        hasAcquisitions: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
        hasAnalysis: z.ZodBoolean;
        hasEmployees: z.ZodBoolean;
        hasFundraising: z.ZodBoolean;
        hasNews: z.ZodBoolean;
        productServiceSlug: z.ZodArray<z.ZodString>;
    }, z.core.$strip>>>;
    slug: z.ZodString;
    typeRecord: z.ZodEnum<{
        "Business Line": "Business Line";
        Company: "Company";
        Fund: "Fund";
        Government: "Government";
        "Investment Firm": "Investment Firm";
        Nonprofit: "Nonprofit";
        Organization: "Organization";
        Product: "Product";
        Service: "Service";
    }>;
    updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
}, z.core.$strip>;
export interface EntitySchemaInput extends z.input<typeof EntitySchema> {
}
export type Entity = z.infer<typeof EntitySchema>;
//# sourceMappingURL=entity.d.ts.map