import { z } from "zod/v4";
/**
 * Which existing entity or person satisfies the requested identity, type, and provider scope, how that was settled, and the candidates considered, most probable first.
 *
 * @openapiSchema Identification
 * @contractShape identification.identification
 * @contractRole canonical
 */
export declare const IdentificationSchema: z.ZodObject<{
    acceptedOwner: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        personId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    }, z.core.$strip>>>;
    candidate: z.ZodArray<z.ZodObject<{
        createdAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        dataCompletionCoverage: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        domainAgreement: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            CONFLICT: "CONFLICT";
            MATCH: "MATCH";
            UNKNOWN: "UNKNOWN";
        }>>>;
        duplicateBasis: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            JUDGED: "JUDGED";
            SHARED_FACT: "SHARED_FACT";
            STUB: "STUB";
        }>>>;
        duplicateProbability: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        foundedYear: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        nameAgreement: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        owner: z.ZodObject<{
            entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            personId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        }, z.core.$strip>;
        probability: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        record: z.ZodType<{
            externalId?: string | null | undefined;
            id: string;
            name?: string | null | undefined;
            operatingStatus?: string | null | undefined;
            publicPath?: string | null | undefined;
            reason: string[];
            score?: number | undefined;
            slug?: string | null | undefined;
            typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
            website?: string | null | undefined;
        }, import("../search/duplicate-candidate-score.ts").SearchDuplicateCandidateScoreSchemaInput, z.core.$ZodTypeInternals<{
            externalId?: string | null | undefined;
            id: string;
            name?: string | null | undefined;
            operatingStatus?: string | null | undefined;
            publicPath?: string | null | undefined;
            reason: string[];
            score?: number | undefined;
            slug?: string | null | undefined;
            typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
            website?: string | null | undefined;
        }, import("../search/duplicate-candidate-score.ts").SearchDuplicateCandidateScoreSchemaInput>>;
        updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        website: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>;
    created: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        createdAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        dataCompletionCoverage: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        domainAgreement: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            CONFLICT: "CONFLICT";
            MATCH: "MATCH";
            UNKNOWN: "UNKNOWN";
        }>>>;
        duplicateBasis: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            JUDGED: "JUDGED";
            SHARED_FACT: "SHARED_FACT";
            STUB: "STUB";
        }>>>;
        duplicateProbability: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        foundedYear: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        nameAgreement: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        owner: z.ZodObject<{
            entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            personId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        }, z.core.$strip>;
        probability: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        record: z.ZodType<{
            externalId?: string | null | undefined;
            id: string;
            name?: string | null | undefined;
            operatingStatus?: string | null | undefined;
            publicPath?: string | null | undefined;
            reason: string[];
            score?: number | undefined;
            slug?: string | null | undefined;
            typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
            website?: string | null | undefined;
        }, import("../search/duplicate-candidate-score.ts").SearchDuplicateCandidateScoreSchemaInput, z.core.$ZodTypeInternals<{
            externalId?: string | null | undefined;
            id: string;
            name?: string | null | undefined;
            operatingStatus?: string | null | undefined;
            publicPath?: string | null | undefined;
            reason: string[];
            score?: number | undefined;
            slug?: string | null | undefined;
            typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
            website?: string | null | undefined;
        }, import("../search/duplicate-candidate-score.ts").SearchDuplicateCandidateScoreSchemaInput>>;
        updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        website: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
    detail: z.ZodString;
    deterministicMatch: z.ZodOptional<z.ZodBoolean>;
    duplicate: z.ZodArray<z.ZodObject<{
        createdAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        dataCompletionCoverage: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        domainAgreement: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            CONFLICT: "CONFLICT";
            MATCH: "MATCH";
            UNKNOWN: "UNKNOWN";
        }>>>;
        duplicateBasis: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            JUDGED: "JUDGED";
            SHARED_FACT: "SHARED_FACT";
            STUB: "STUB";
        }>>>;
        duplicateProbability: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        foundedYear: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        nameAgreement: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        owner: z.ZodObject<{
            entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            personId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        }, z.core.$strip>;
        probability: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        record: z.ZodType<{
            externalId?: string | null | undefined;
            id: string;
            name?: string | null | undefined;
            operatingStatus?: string | null | undefined;
            publicPath?: string | null | undefined;
            reason: string[];
            score?: number | undefined;
            slug?: string | null | undefined;
            typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
            website?: string | null | undefined;
        }, import("../search/duplicate-candidate-score.ts").SearchDuplicateCandidateScoreSchemaInput, z.core.$ZodTypeInternals<{
            externalId?: string | null | undefined;
            id: string;
            name?: string | null | undefined;
            operatingStatus?: string | null | undefined;
            publicPath?: string | null | undefined;
            reason: string[];
            score?: number | undefined;
            slug?: string | null | undefined;
            typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
            website?: string | null | undefined;
        }, import("../search/duplicate-candidate-score.ts").SearchDuplicateCandidateScoreSchemaInput>>;
        updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        website: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>;
    enrichmentRunId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    filing: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        deduped: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        jobId: z.ZodUUID;
        maxRuntimeSeconds: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        mode: z.ZodString;
        nextPollAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        notificationMessage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        statusUrl: z.ZodString;
    }, z.core.$strip>>>;
    filingRefusal: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        CLASSIFICATION_INACTIVE_TAG: "CLASSIFICATION_INACTIVE_TAG";
        DUPLICATE_CREATE_REVIEW: "DUPLICATE_CREATE_REVIEW";
        NEWS_SOURCE_URL: "NEWS_SOURCE_URL";
        STRICT_URL_LOOKUP: "STRICT_URL_LOOKUP";
        URL_DUPLICATE: "URL_DUPLICATE";
    }>, z.ZodString]> & {
        enum: {
            CLASSIFICATION_INACTIVE_TAG: "CLASSIFICATION_INACTIVE_TAG";
            DUPLICATE_CREATE_REVIEW: "DUPLICATE_CREATE_REVIEW";
            NEWS_SOURCE_URL: "NEWS_SOURCE_URL";
            STRICT_URL_LOOKUP: "STRICT_URL_LOOKUP";
            URL_DUPLICATE: "URL_DUPLICATE";
        };
    }>>;
    filingRefusalDetail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    filingResolution: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        acceptedValue: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
        action: z.ZodEnum<{
            authenticate: "authenticate";
            removeParameter: "removeParameter";
            reviewCandidates: "reviewCandidates";
            setField: "setField";
            setParameter: "setParameter";
            useEndpoint: "useEndpoint";
        }>;
        endpoint: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        fieldPath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        parameter: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        retryable: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    }, z.core.$strip>>>;
    inserted: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    languageModelSettled: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    match: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        createdAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        dataCompletionCoverage: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        domainAgreement: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            CONFLICT: "CONFLICT";
            MATCH: "MATCH";
            UNKNOWN: "UNKNOWN";
        }>>>;
        duplicateBasis: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            JUDGED: "JUDGED";
            SHARED_FACT: "SHARED_FACT";
            STUB: "STUB";
        }>>>;
        duplicateProbability: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        foundedYear: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        nameAgreement: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        owner: z.ZodObject<{
            entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            personId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        }, z.core.$strip>;
        probability: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        record: z.ZodType<{
            externalId?: string | null | undefined;
            id: string;
            name?: string | null | undefined;
            operatingStatus?: string | null | undefined;
            publicPath?: string | null | undefined;
            reason: string[];
            score?: number | undefined;
            slug?: string | null | undefined;
            typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
            website?: string | null | undefined;
        }, import("../search/duplicate-candidate-score.ts").SearchDuplicateCandidateScoreSchemaInput, z.core.$ZodTypeInternals<{
            externalId?: string | null | undefined;
            id: string;
            name?: string | null | undefined;
            operatingStatus?: string | null | undefined;
            publicPath?: string | null | undefined;
            reason: string[];
            score?: number | undefined;
            slug?: string | null | undefined;
            typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
            website?: string | null | undefined;
        }, import("../search/duplicate-candidate-score.ts").SearchDuplicateCandidateScoreSchemaInput>>;
        updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        website: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
    matchedVia: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    officialUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    siteVerdict: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        kind: z.ZodUnion<readonly [z.ZodEnum<{
            NO_ORGANIZATION: "NO_ORGANIZATION";
            PARKED: "PARKED";
            PERSONAL: "PERSONAL";
        }>, z.ZodString]> & {
            enum: {
                NO_ORGANIZATION: "NO_ORGANIZATION";
                PARKED: "PARKED";
                PERSONAL: "PERSONAL";
            };
        };
    }, z.core.$strip>>>;
    status: z.ZodEnum<{
        MATCHED: "MATCHED";
        NEEDS_REVIEW: "NEEDS_REVIEW";
        NO_MATCH: "NO_MATCH";
    }>;
    unreadPage: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        detail: z.ZodString;
        retryAt: z.ZodISODateTime;
        websiteFailed: z.ZodBoolean;
    }, z.core.$strip>>>;
    urlHostForm: z.ZodArray<z.ZodType<{
        concluded: boolean;
        crawlCdnProvider?: "akamai" | "awsCloudfront" | "azureCdn" | "bunny" | "cdn77" | "cdnetworks" | "cloudflare" | "digitalocean" | "fastly" | "gcore" | "googlecloudCdn" | "incapsula" | "keycdn" | "leaseweb" | "netlify" | "none" | "stackpath" | "sucuri" | "unknown" | "vercel" | null | undefined;
        crawlRenderMode?: "jsEnhanced" | "jsRequired" | "static" | null | undefined;
        landingHost?: string | null | undefined;
        outcome?: "noResponse" | "refusal" | "rejection" | "success" | "transient" | null | undefined;
        status?: string | null | undefined;
        submittedUrl: string;
        url: string;
    }, import("../url/host-form-resolution.ts").UrlHostFormResolutionSchemaInput, z.core.$ZodTypeInternals<{
        concluded: boolean;
        crawlCdnProvider?: "akamai" | "awsCloudfront" | "azureCdn" | "bunny" | "cdn77" | "cdnetworks" | "cloudflare" | "digitalocean" | "fastly" | "gcore" | "googlecloudCdn" | "incapsula" | "keycdn" | "leaseweb" | "netlify" | "none" | "stackpath" | "sucuri" | "unknown" | "vercel" | null | undefined;
        crawlRenderMode?: "jsEnhanced" | "jsRequired" | "static" | null | undefined;
        landingHost?: string | null | undefined;
        outcome?: "noResponse" | "refusal" | "rejection" | "success" | "transient" | null | undefined;
        status?: string | null | undefined;
        submittedUrl: string;
        url: string;
    }, import("../url/host-form-resolution.ts").UrlHostFormResolutionSchemaInput>>>;
}, z.core.$strip>;
export interface IdentificationSchemaInput extends z.input<typeof IdentificationSchema> {
}
export type Identification = z.infer<typeof IdentificationSchema>;
