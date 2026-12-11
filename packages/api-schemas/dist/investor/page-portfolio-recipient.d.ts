import { z } from "zod/v4";
declare const PageInvestorPortfolioRecipientSchemaDefinition: z.ZodObject<{
    content: z.ZodOptional<z.ZodArray<z.ZodType<{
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
        funding: {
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
        };
    }, import("./portfolio-recipient.ts").InvestorPortfolioRecipientSchemaInput, z.core.$ZodTypeInternals<{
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
        funding: {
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
        };
    }, import("./portfolio-recipient.ts").InvestorPortfolioRecipientSchemaInput>>>>;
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
type PageInvestorPortfolioRecipientDefinition = z.infer<typeof PageInvestorPortfolioRecipientSchemaDefinition>;
export interface PageInvestorPortfolioRecipientSchemaInput extends z.input<typeof PageInvestorPortfolioRecipientSchemaDefinition> {
}
/**
 * @openapiSchema PageInvestorPortfolioRecipient
 * @contractShape investor.page-portfolio-recipient
 * @contractRole canonical
 * @ownerModule investor/page-portfolio-recipient.ts
 */
export declare const PageInvestorPortfolioRecipientSchema: z.ZodType<PageInvestorPortfolioRecipientDefinition, PageInvestorPortfolioRecipientSchemaInput>;
export type PageInvestorPortfolioRecipient = z.infer<typeof PageInvestorPortfolioRecipientSchema>;
export {};
