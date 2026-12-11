import { z } from "zod/v4";
declare const PageEntitySimilaritySummarySchemaDefinition: z.ZodObject<{
    content: z.ZodOptional<z.ZodArray<z.ZodType<{
        core: {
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
        fundingDetail?: {
            applicability?: string | null | undefined;
            currency?: string | null | undefined;
            currentValuation?: {
                amount: string;
                asOfDate?: string | null | undefined;
                basis?: "postMoney" | "preMoney" | "reported" | null | undefined;
                currency?: string | null | undefined;
                postMoneyUsd?: string | null | undefined;
                referenceValue?: string | null | undefined;
                source: string;
                sourceRef: string;
            } | null | undefined;
            disclosedStage?: string | null | undefined;
            disclosedStageTransactionId?: string | null | undefined;
            fundingRoundCount: number;
            investorCount: number;
            latestValuation?: number | null | undefined;
            mostRecentAmount?: number | null | undefined;
            mostRecentDate?: string | null | undefined;
            stage?: string | null | undefined;
            totalRaised: number;
            totalRaisedAmountRoundCount?: number | null | undefined;
            totalRaisedRoundCount?: number | null | undefined;
            totalRaisedUsd?: number | null | undefined;
            totalRaisedUsdRoundCount?: number | null | undefined;
            unconvertedRoundCount: number;
        } | null | undefined;
        similarity: {
            compositeScore?: number | null | undefined;
            cosineScore?: number | null | undefined;
            curatedAsOf?: string | null | undefined;
            curatedRelationshipType?: string | null | undefined;
            curatedSource?: string | null | undefined;
            derivedFromEntityId?: string | null | undefined;
            matchedSectionWeight?: number | null | undefined;
            origin: string;
            rank: number;
            sharedSectionCount?: number | null | undefined;
        };
        urlLink: {
            crawlCdnProvider?: "akamai" | "awsCloudfront" | "azureCdn" | "bunny" | "cdn77" | "cdnetworks" | "cloudflare" | "digitalocean" | "fastly" | "gcore" | "googlecloudCdn" | "incapsula" | "keycdn" | "leaseweb" | "netlify" | "none" | "stackpath" | "sucuri" | "unknown" | "vercel" | null | undefined;
            crawlRenderMode?: "jsEnhanced" | "jsRequired" | "static" | null | undefined;
            createdAt?: string | null | undefined;
            id?: number | null | undefined;
            isCurrent?: boolean | null | undefined;
            isPrimary?: boolean | null | undefined;
            owner?: {
                entityId?: string | null | undefined;
                personId?: string | null | undefined;
            } | null | undefined;
            sourceId?: string | null | undefined;
            status?: string | null | undefined;
            statusChecked?: string | null | undefined;
            updatedAt?: string | null | undefined;
            url: string;
            urlType: string;
        }[];
    }, import("./similarity-summary.ts").EntitySimilaritySummarySchemaInput, z.core.$ZodTypeInternals<{
        core: {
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
        fundingDetail?: {
            applicability?: string | null | undefined;
            currency?: string | null | undefined;
            currentValuation?: {
                amount: string;
                asOfDate?: string | null | undefined;
                basis?: "postMoney" | "preMoney" | "reported" | null | undefined;
                currency?: string | null | undefined;
                postMoneyUsd?: string | null | undefined;
                referenceValue?: string | null | undefined;
                source: string;
                sourceRef: string;
            } | null | undefined;
            disclosedStage?: string | null | undefined;
            disclosedStageTransactionId?: string | null | undefined;
            fundingRoundCount: number;
            investorCount: number;
            latestValuation?: number | null | undefined;
            mostRecentAmount?: number | null | undefined;
            mostRecentDate?: string | null | undefined;
            stage?: string | null | undefined;
            totalRaised: number;
            totalRaisedAmountRoundCount?: number | null | undefined;
            totalRaisedRoundCount?: number | null | undefined;
            totalRaisedUsd?: number | null | undefined;
            totalRaisedUsdRoundCount?: number | null | undefined;
            unconvertedRoundCount: number;
        } | null | undefined;
        similarity: {
            compositeScore?: number | null | undefined;
            cosineScore?: number | null | undefined;
            curatedAsOf?: string | null | undefined;
            curatedRelationshipType?: string | null | undefined;
            curatedSource?: string | null | undefined;
            derivedFromEntityId?: string | null | undefined;
            matchedSectionWeight?: number | null | undefined;
            origin: string;
            rank: number;
            sharedSectionCount?: number | null | undefined;
        };
        urlLink: {
            crawlCdnProvider?: "akamai" | "awsCloudfront" | "azureCdn" | "bunny" | "cdn77" | "cdnetworks" | "cloudflare" | "digitalocean" | "fastly" | "gcore" | "googlecloudCdn" | "incapsula" | "keycdn" | "leaseweb" | "netlify" | "none" | "stackpath" | "sucuri" | "unknown" | "vercel" | null | undefined;
            crawlRenderMode?: "jsEnhanced" | "jsRequired" | "static" | null | undefined;
            createdAt?: string | null | undefined;
            id?: number | null | undefined;
            isCurrent?: boolean | null | undefined;
            isPrimary?: boolean | null | undefined;
            owner?: {
                entityId?: string | null | undefined;
                personId?: string | null | undefined;
            } | null | undefined;
            sourceId?: string | null | undefined;
            status?: string | null | undefined;
            statusChecked?: string | null | undefined;
            updatedAt?: string | null | undefined;
            url: string;
            urlType: string;
        }[];
    }, import("./similarity-summary.ts").EntitySimilaritySummarySchemaInput>>>>;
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
type PageEntitySimilaritySummaryDefinition = z.infer<typeof PageEntitySimilaritySummarySchemaDefinition>;
export interface PageEntitySimilaritySummarySchemaInput extends z.input<typeof PageEntitySimilaritySummarySchemaDefinition> {
}
/**
 * @openapiSchema PageEntitySimilaritySummary
 * @contractShape entity.page-similarity-summary
 * @contractRole canonical
 * @ownerModule entity/page-similarity-summary.ts
 */
export declare const PageEntitySimilaritySummarySchema: z.ZodType<PageEntitySimilaritySummaryDefinition, PageEntitySimilaritySummarySchemaInput>;
export type PageEntitySimilaritySummary = z.infer<typeof PageEntitySimilaritySummarySchema>;
export {};
