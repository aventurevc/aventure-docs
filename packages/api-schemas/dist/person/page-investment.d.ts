import { z } from "zod/v4";
declare const PagePersonInvestmentSchemaDefinition: z.ZodObject<{
    content: z.ZodOptional<z.ZodArray<z.ZodType<{
        amount?: number | null | undefined;
        company: {
            entity: {
                defaultCurrency?: string | null | undefined;
                foundedYear?: number | null | undefined;
                id: string;
                image: {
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
                };
                lastModifiedAt?: string | null | undefined;
                nameAlias: {
                    displayable?: boolean | null | undefined;
                    name: string;
                    type?: "alternativeDba" | "relatedLegal" | null | undefined;
                }[];
                nameBrand: string;
                nameLegal?: string | null | undefined;
                operatingStatus?: string | null | undefined;
                publicId?: string | null | undefined;
                publicUrl?: string | null | undefined;
                sitemap?: {
                    hasAcquisitions?: boolean | undefined;
                    hasAnalysis: boolean;
                    hasEmployees: boolean;
                    hasFundraising: boolean;
                    hasNews: boolean;
                    productServiceSlug: string[];
                } | null | undefined;
                slug: string;
                typeRecord: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service";
                updatedAt?: string | null | undefined;
            };
            headquartersCity?: string | null | undefined;
            headquartersCountry?: string | null | undefined;
            headquartersRegion?: string | null | undefined;
            industry?: string | null | undefined;
        };
        date?: string | null | undefined;
        fundraiseTransaction?: {
            amountRaised?: number | null | undefined;
            dateAnnounced?: string | null | undefined;
            id: string;
            image: {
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
            };
            investorCount?: number | null | undefined;
            nameBrand: string;
            round?: string | null | undefined;
            status?: string | null | undefined;
            valuationPostMoney?: number | null | undefined;
        } | null | undefined;
        fundraiseTransactionId: string;
        id: string;
        investmentDate: string;
        investorAttribution?: {
            amountInvested?: number | null | undefined;
            attributionType: string;
            beneficialEntityId?: string | null | undefined;
            fundManagerRelationshipId?: number | null | undefined;
            joinId: string;
            leadInvestor: boolean;
            recordedEntityId?: string | null | undefined;
            round?: {
                round: string;
            } | null | undefined;
            transactionId: string;
        } | null | undefined;
        round?: string | null | undefined;
    }, import("./investment.ts").PersonInvestmentSchemaInput, z.core.$ZodTypeInternals<{
        amount?: number | null | undefined;
        company: {
            entity: {
                defaultCurrency?: string | null | undefined;
                foundedYear?: number | null | undefined;
                id: string;
                image: {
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
                };
                lastModifiedAt?: string | null | undefined;
                nameAlias: {
                    displayable?: boolean | null | undefined;
                    name: string;
                    type?: "alternativeDba" | "relatedLegal" | null | undefined;
                }[];
                nameBrand: string;
                nameLegal?: string | null | undefined;
                operatingStatus?: string | null | undefined;
                publicId?: string | null | undefined;
                publicUrl?: string | null | undefined;
                sitemap?: {
                    hasAcquisitions?: boolean | undefined;
                    hasAnalysis: boolean;
                    hasEmployees: boolean;
                    hasFundraising: boolean;
                    hasNews: boolean;
                    productServiceSlug: string[];
                } | null | undefined;
                slug: string;
                typeRecord: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service";
                updatedAt?: string | null | undefined;
            };
            headquartersCity?: string | null | undefined;
            headquartersCountry?: string | null | undefined;
            headquartersRegion?: string | null | undefined;
            industry?: string | null | undefined;
        };
        date?: string | null | undefined;
        fundraiseTransaction?: {
            amountRaised?: number | null | undefined;
            dateAnnounced?: string | null | undefined;
            id: string;
            image: {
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
            };
            investorCount?: number | null | undefined;
            nameBrand: string;
            round?: string | null | undefined;
            status?: string | null | undefined;
            valuationPostMoney?: number | null | undefined;
        } | null | undefined;
        fundraiseTransactionId: string;
        id: string;
        investmentDate: string;
        investorAttribution?: {
            amountInvested?: number | null | undefined;
            attributionType: string;
            beneficialEntityId?: string | null | undefined;
            fundManagerRelationshipId?: number | null | undefined;
            joinId: string;
            leadInvestor: boolean;
            recordedEntityId?: string | null | undefined;
            round?: {
                round: string;
            } | null | undefined;
            transactionId: string;
        } | null | undefined;
        round?: string | null | undefined;
    }, import("./investment.ts").PersonInvestmentSchemaInput>>>>;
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
type PagePersonInvestmentDefinition = z.infer<typeof PagePersonInvestmentSchemaDefinition>;
export interface PagePersonInvestmentSchemaInput extends z.input<typeof PagePersonInvestmentSchemaDefinition> {
}
/**
 * @openapiSchema PagePersonInvestment
 * @contractShape person.page-investment
 * @contractRole canonical
 * @ownerModule person/page-investment.ts
 */
export declare const PagePersonInvestmentSchema: z.ZodType<PagePersonInvestmentDefinition, PagePersonInvestmentSchemaInput>;
export type PagePersonInvestment = z.infer<typeof PagePersonInvestmentSchema>;
export {};
