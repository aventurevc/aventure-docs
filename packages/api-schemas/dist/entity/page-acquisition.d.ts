import { z } from "zod/v4";
declare const PageEntityAcquisitionSchemaDefinition: z.ZodObject<{
    content: z.ZodOptional<z.ZodArray<z.ZodObject<{
        acquiredEntity: z.ZodObject<{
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
        acquirerEntity: z.ZodObject<{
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
        amount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        announcedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        asOf: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        completedAt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        counterpartSignals: z.ZodOptional<z.ZodNullable<z.ZodObject<{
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
            industry: z.ZodArray<z.ZodString>;
            short: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            totalRaisedUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>>>;
        createdAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        dataConfidence: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            High: "High";
            Low: "Low";
            Medium: "Medium";
            Verified: "Verified";
        }>>>;
        dealStatus: z.ZodOptional<z.ZodUnion<readonly [z.ZodEnum<{
            Canceled: "Canceled";
            Completed: "Completed";
            Pending: "Pending";
        }>, z.ZodString]> & {
            enum: {
                Canceled: "Canceled";
                Completed: "Completed";
                Pending: "Pending";
            };
        }>;
        evidence: z.ZodType<{
            fundraiseInvestorJoin: boolean;
            fundraiseTransaction: boolean;
            operatingStatus: boolean;
            relationship: boolean;
        }, import("./acquisition-evidence.ts").EntityAcquisitionEvidenceSchemaInput, z.core.$ZodTypeInternals<{
            fundraiseInvestorJoin: boolean;
            fundraiseTransaction: boolean;
            operatingStatus: boolean;
            relationship: boolean;
        }, import("./acquisition-evidence.ts").EntityAcquisitionEvidenceSchemaInput>>;
        fundraiseTransactionId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        investorJoinId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        isCurrent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        publicSource: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            lastFetchedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            publishedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            recordedAt: z.ZodISODateTime;
            sourceDetail: z.ZodString;
        }, z.core.$strip>>>;
        relationshipId: z.ZodInt;
        status: z.ZodUnion<readonly [z.ZodEnum<{
            Acquired: "Acquired";
            "Acquired Subsidiary": "Acquired Subsidiary";
            Acquisition: "Acquisition";
        }>, z.ZodString]> & {
            enum: {
                Acquired: "Acquired";
                "Acquired Subsidiary": "Acquired Subsidiary";
                Acquisition: "Acquisition";
            };
        };
        transactionStatus: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
            Active: "Active";
            Announced: "Announced";
            "Announced; subject to approvals and closing conditions": "Announced; subject to approvals and closing conditions";
            Canceled: "Canceled";
            Closed: "Closed";
            Completed: "Completed";
            "In Progress": "In Progress";
            Open: "Open";
        }>, z.ZodString]> & {
            enum: {
                Active: "Active";
                Announced: "Announced";
                "Announced; subject to approvals and closing conditions": "Announced; subject to approvals and closing conditions";
                Canceled: "Canceled";
                Closed: "Closed";
                Completed: "Completed";
                "In Progress": "In Progress";
                Open: "Open";
            };
        }>>;
        updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    }, z.core.$strip>>>;
    empty: z.ZodOptional<z.ZodBoolean>;
    first: z.ZodOptional<z.ZodBoolean>;
    last: z.ZodOptional<z.ZodBoolean>;
    number: z.ZodOptional<z.ZodInt>;
    numberOfElements: z.ZodOptional<z.ZodInt>;
    pageable: z.ZodOptional<z.ZodObject<{
        offset: z.ZodOptional<z.ZodNumber>;
        paged: z.ZodOptional<z.ZodBoolean>;
        pageNumber: z.ZodOptional<z.ZodInt>;
        pageSize: z.ZodOptional<z.ZodInt>;
        sort: z.ZodOptional<z.ZodObject<{
            empty: z.ZodOptional<z.ZodBoolean>;
            sorted: z.ZodOptional<z.ZodBoolean>;
            unsorted: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        unpaged: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    size: z.ZodOptional<z.ZodInt>;
    sort: z.ZodOptional<z.ZodObject<{
        empty: z.ZodOptional<z.ZodBoolean>;
        sorted: z.ZodOptional<z.ZodBoolean>;
        unsorted: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    totalElements: z.ZodOptional<z.ZodNumber>;
    totalPages: z.ZodOptional<z.ZodInt>;
}, z.core.$strip>;
type PageEntityAcquisitionDefinition = z.infer<typeof PageEntityAcquisitionSchemaDefinition>;
export interface PageEntityAcquisitionSchemaInput extends z.input<typeof PageEntityAcquisitionSchemaDefinition> {
}
/**
 * @openapiSchema PageEntityAcquisition
 * @contractShape entity.page-acquisition
 * @contractRole canonical
 * @ownerModule entity/page-acquisition.ts
 */
export declare const PageEntityAcquisitionSchema: z.ZodType<PageEntityAcquisitionDefinition, PageEntityAcquisitionSchemaInput>;
export type PageEntityAcquisition = z.infer<typeof PageEntityAcquisitionSchema>;
export {};
