import { z } from "zod/v4";
/**
 * Compact bounded enrichment summary for entity tab rows: short summary, current industries, operating headquarters, total funding raised in USD, and latest employee count.
 *
 * @openapiSchema EntitySummarySignals
 * @endpoint GET /v1/entities/lookup-exact
 * @endpoint GET /v1/search/link
 * @endpoint GET /v1/entities/{entityId}
 * @endpoint GET /v1/entities/{entityId}/acquisitions
 * @endpoint GET /v1/entities/{entityId}/acquisitions/{relationshipId}
 * @endpoint GET /v1/entities/{entityId}/investors
 * @endpoint GET /v1/entities/{entityId}/product-services
 * @endpoint GET /v1/entities/{entityId}/relationships
 * @endpoint GET /v1/entities/relationships/{relationshipId}
 * @endpoint GET /v1/search/link/jobs/{jobId}
 * @endpoint GET /v1/search/shared/{id}
 * @endpoint GET /v1/search/shared/slug/{slug}
 * @endpoint POST /v1/entities/lookup-batch
 * @endpoint POST /v1/entities/lookup-matches
 * @endpoint POST /v1/entities/search
 * @endpoint POST /v1/search
 * @endpoint POST /v1/search/shared
 * @usedBySchema EntityAcquisitionSchema
 * @usedBySchema EntityRelationshipSchema
 * @contractShape entity.summary-signals
 * @contractRole canonical
 */
export declare const EntitySummarySignalsSchema: z.ZodObject<{
    employeeCount: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        asOfDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        fact: z.ZodType<{
            asOfDate?: string | null | undefined;
            currentEligible?: boolean | null | undefined;
            dataConfidence?: "high" | "low" | "medium" | null | undefined;
            dateValue?: string | null | undefined;
            decimalValue?: string | null | undefined;
            measurementBasis?: string | null | undefined;
            numericValue?: number | null | undefined;
            referenceValue?: string | null | undefined;
            reportingScope?: string | null | undefined;
            source?: string | null | undefined;
            textValue?: string | null | undefined;
            updatedAt?: string | null | undefined;
            valueType: "date" | "monetary" | "numeric" | "percentage" | "text";
        }, import("./research-fact-value.ts").EntityResearchFactValueSchemaInput, z.core.$ZodTypeInternals<{
            asOfDate?: string | null | undefined;
            currentEligible?: boolean | null | undefined;
            dataConfidence?: "high" | "low" | "medium" | null | undefined;
            dateValue?: string | null | undefined;
            decimalValue?: string | null | undefined;
            measurementBasis?: string | null | undefined;
            numericValue?: number | null | undefined;
            referenceValue?: string | null | undefined;
            reportingScope?: string | null | undefined;
            source?: string | null | undefined;
            textValue?: string | null | undefined;
            updatedAt?: string | null | undefined;
            valueType: "date" | "monetary" | "numeric" | "percentage" | "text";
        }, import("./research-fact-value.ts").EntityResearchFactValueSchemaInput>>;
        id: z.ZodString;
    }, z.core.$strip>>>;
    hq: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        address: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        addressLine1: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        addressLine2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        association: z.ZodOptional<z.ZodArray<z.ZodType<{
            endDate?: string | null | undefined;
            id: number;
            isCurrent: boolean;
            role?: "domicile" | "dominant" | "origin" | null | undefined;
            startDate?: string | null | undefined;
        }, import("../address/association.ts").AddressAssociationSchemaInput, z.core.$ZodTypeInternals<{
            endDate?: string | null | undefined;
            id: number;
            isCurrent: boolean;
            role?: "domicile" | "dominant" | "origin" | null | undefined;
            startDate?: string | null | undefined;
        }, import("../address/association.ts").AddressAssociationSchemaInput>>>>;
        city: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
            name: z.ZodString;
        }, z.core.$strip>>>;
        country: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            countryCodeChar2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            countryCodeChar3: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
            name: z.ZodString;
            unRegion: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            unSubregion: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>>;
        countryAbbrev: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        createdAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        fullAddress: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        isCurrent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        isHq: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        isPrimary: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        latitude: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        longitude: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        postalCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        state: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
            name: z.ZodString;
            stateAbbrev: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>>;
        stateAbbrev: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        street: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    }, z.core.$strip>>>;
    industry: z.ZodArray<z.ZodString>;
    short: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    totalRaisedUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
export interface EntitySummarySignalsSchemaInput extends z.input<typeof EntitySummarySignalsSchema> {
}
export type EntitySummarySignals = z.infer<typeof EntitySummarySignalsSchema>;
//# sourceMappingURL=summary-signals.d.ts.map