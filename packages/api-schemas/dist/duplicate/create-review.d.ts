import { z } from "zod/v4";
declare const DuplicateCreateReviewSchemaDefinition: z.ZodObject<{
    candidate: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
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
    }, import("../search/duplicate-candidate-score.ts").SearchDuplicateCandidateScoreSchemaInput>>>>>;
    conflictType: z.ZodIntersection<z.ZodUnion<readonly [z.ZodEnum<{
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
    }, z.ZodEnum<{
        DUPLICATE_CREATE_REVIEW: "DUPLICATE_CREATE_REVIEW";
    }>>;
    newsCandidate: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
        externalId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        id: z.ZodInt;
        publicationScore: z.ZodInt;
        reason: z.ZodArray<z.ZodString>;
        score: z.ZodInt;
        slug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>>;
    overridePath: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    threshold: z.ZodInt;
}, z.core.$strip>;
type DuplicateCreateReviewDefinition = z.infer<typeof DuplicateCreateReviewSchemaDefinition>;
export interface DuplicateCreateReviewSchemaInput extends z.input<typeof DuplicateCreateReviewSchemaDefinition> {
}
/**
 * Candidate-review conflict details returned in ProblemDetail.details for create gates and deterministic lookup ambiguity. The returned candidates are the decision surface: update the matching candidate, create with duplicate override only when every candidate is distinct from the source-backed target, or block when identity is unresolved. score and threshold rank review priority; they are not proof that the requested record is absent.
 *
 * @openapiSchema DuplicateCreateReview
 * @standardProblemResponse
 * @contractShape duplicate.create-review
 * @contractRole canonical
 */
export declare const DuplicateCreateReviewSchema: z.ZodType<DuplicateCreateReviewDefinition, DuplicateCreateReviewSchemaInput>;
export type DuplicateCreateReview = z.infer<typeof DuplicateCreateReviewSchema>;
export {};
