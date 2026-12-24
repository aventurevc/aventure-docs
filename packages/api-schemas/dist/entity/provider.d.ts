import { z } from "zod/v4";
/**
 * The current entity a fund or product/service is offered by: a fund's manager organization, a product/service's provider, through its current primary relationship to a live, publicly listed provider. Null on every other entity type.
 *
 * @openapiSchema EntityProvider
 * @contractShape entity.provider
 * @contractRole canonical
 */
export declare const EntityProviderSchema: z.ZodObject<{
    entity: z.ZodObject<{
        defaultCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        foundedYear: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        id: z.ZodUUID;
        image: z.ZodObject<{
            hasOwnLogo: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            isMonogram: z.ZodBoolean;
            logo: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            logoSquare: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            logoSquareHash: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            logoSquareVariant: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
                contentType: string;
                height: number;
                path: string;
                width: number;
            }, import("../image/variant.ts").ImageVariantSchemaInput, z.core.$ZodTypeInternals<{
                contentType: string;
                height: number;
                path: string;
                width: number;
            }, import("../image/variant.ts").ImageVariantSchemaInput>>>>>;
            logoVariant: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
                contentType: string;
                height: number;
                path: string;
                width: number;
            }, import("../image/variant.ts").ImageVariantSchemaInput, z.core.$ZodTypeInternals<{
                contentType: string;
                height: number;
                path: string;
                width: number;
            }, import("../image/variant.ts").ImageVariantSchemaInput>>>>>;
        }, z.core.$strip>;
        lastModifiedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        nameAlias: z.ZodArray<z.ZodObject<{
            displayable: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            name: z.ZodString;
            type: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
                abbreviation: "abbreviation";
                alternativeDba: "alternativeDba";
                formerName: "formerName";
                productBrand: "productBrand";
                registeredOtherName: "registeredOtherName";
                relatedLegal: "relatedLegal";
            }>, z.ZodString]> & {
                enum: {
                    abbreviation: "abbreviation";
                    alternativeDba: "alternativeDba";
                    formerName: "formerName";
                    productBrand: "productBrand";
                    registeredOtherName: "registeredOtherName";
                    relatedLegal: "relatedLegal";
                };
            }>>;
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
    headquarters: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        address: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        addressLine1: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        addressLine2: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        association: z.ZodOptional<z.ZodArray<z.ZodType<{
            endDate?: string | null | undefined;
            id: number;
            isCurrent: boolean;
            role?: string | null | undefined;
            startDate?: string | null | undefined;
        }, import("../address/association.ts").AddressAssociationSchemaInput, z.core.$ZodTypeInternals<{
            endDate?: string | null | undefined;
            id: number;
            isCurrent: boolean;
            role?: string | null | undefined;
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
    relationshipType: z.ZodEnum<{
        fundManagerFirm: "fundManagerFirm";
        productService: "productService";
    }>;
    researchDetail: z.ZodOptional<z.ZodArray<z.ZodType<{
        asOfDate?: string | null | undefined;
        currentEligible?: boolean | null | undefined;
        decimalValue?: string | null | undefined;
        derivedRange?: {
            asOfDate: string;
            bucket: "beyondTwoYears" | "pastDue" | "sixToTwelveMonths" | "threeToSixMonths" | "twelveToTwentyFourMonths" | "withinThreeMonths";
            monthsFromNow: number;
            targetDate: string;
        } | null | undefined;
        discreteValue?: number | null | undefined;
        entityId: string;
        id: number;
        measurementBasis?: string | null | undefined;
        publicSource?: {
            lastFetchedAt?: string | null | undefined;
            publishedAt?: string | null | undefined;
            recordedAt: string;
            sourceDetail: string;
        } | null | undefined;
        reportingScope?: string | null | undefined;
        textValue?: string | null | undefined;
        typeResearchDetail: string;
        updatedAt?: string | null | undefined;
        valueResearchDetail?: string | null | undefined;
        valueType: "date" | "monetary" | "numeric" | "percentage" | "text";
    }, import("./research-detail.ts").EntityResearchDetailSchemaInput, z.core.$ZodTypeInternals<{
        asOfDate?: string | null | undefined;
        currentEligible?: boolean | null | undefined;
        decimalValue?: string | null | undefined;
        derivedRange?: {
            asOfDate: string;
            bucket: "beyondTwoYears" | "pastDue" | "sixToTwelveMonths" | "threeToSixMonths" | "twelveToTwentyFourMonths" | "withinThreeMonths";
            monthsFromNow: number;
            targetDate: string;
        } | null | undefined;
        discreteValue?: number | null | undefined;
        entityId: string;
        id: number;
        measurementBasis?: string | null | undefined;
        publicSource?: {
            lastFetchedAt?: string | null | undefined;
            publishedAt?: string | null | undefined;
            recordedAt: string;
            sourceDetail: string;
        } | null | undefined;
        reportingScope?: string | null | undefined;
        textValue?: string | null | undefined;
        typeResearchDetail: string;
        updatedAt?: string | null | undefined;
        valueResearchDetail?: string | null | undefined;
        valueType: "date" | "monetary" | "numeric" | "percentage" | "text";
    }, import("./research-detail.ts").EntityResearchDetailSchemaInput>>>>;
    shortDescription: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export interface EntityProviderSchemaInput extends z.input<typeof EntityProviderSchema> {
}
export type EntityProvider = z.infer<typeof EntityProviderSchema>;
