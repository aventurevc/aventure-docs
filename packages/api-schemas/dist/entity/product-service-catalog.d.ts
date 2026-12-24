import { z } from "zod/v4";
declare const EntityProductServiceCatalogSchemaDefinition: z.ZodObject<{
    buyerFacet: z.ZodArray<z.ZodString>;
    competingProvider: z.ZodArray<z.ZodType<{
        comparisonSignals?: {
            acquirer?: {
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
                    type?: string | null | undefined;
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
            } | null | undefined;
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
            fundingStage?: string | null | undefined;
            marketValuation?: {
                cashAndShortTermInvestmentsUsd?: number | null | undefined;
                closePriceUsd: number;
                computedAt: string;
                ebitdaMargin?: number | null | undefined;
                enterpriseValueUsd?: number | null | undefined;
                evToEbit?: number | null | undefined;
                evToEbitda?: number | null | undefined;
                evToFreeCashFlow?: number | null | undefined;
                evToGrossProfit?: number | null | undefined;
                evToRevenue?: number | null | undefined;
                exchange?: string | null | undefined;
                freeCashFlowMargin?: number | null | undefined;
                grossMargin?: number | null | undefined;
                ltmEbitdaUsd?: number | null | undefined;
                ltmEbitUsd?: number | null | undefined;
                ltmFreeCashFlowUsd?: number | null | undefined;
                ltmGrossProfitUsd?: number | null | undefined;
                ltmNetIncomeUsd?: number | null | undefined;
                ltmOperatingCashFlowUsd?: number | null | undefined;
                ltmRevenueUsd?: number | null | undefined;
                marketCapUsd?: number | null | undefined;
                netDebtUsd?: number | null | undefined;
                netMargin?: number | null | undefined;
                operatingMargin?: number | null | undefined;
                priceDate: string;
                priceSource: string;
                priceStatus: string;
                priceToEarnings?: number | null | undefined;
                revenueGrowthYoy?: number | null | undefined;
                sharesOutstanding?: number | null | undefined;
                ticker: string;
                totalDebtUsd?: number | null | undefined;
            } | null | undefined;
            ownership: string[];
            pricingModel: string[];
            profileStatus?: {
                headline: string;
                isAcquired?: boolean | null | undefined;
                isClosed?: boolean | null | undefined;
                isTerminal?: boolean | null | undefined;
            } | undefined;
            sellsTo: string[];
            short?: string | null | undefined;
            totalRaised?: number | null | undefined;
            website?: string | null | undefined;
        } | null | undefined;
        competitorProduct: {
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
                type?: string | null | undefined;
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
        }[];
        evidenceCount: number;
        matchedOffering: {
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
                type?: string | null | undefined;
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
        }[];
        offeringMatch?: {
            competitorProductId: string;
            offeringId: string;
        }[] | null | undefined;
        provider: {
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
                type?: string | null | undefined;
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
    }, import("./competitor-group.ts").EntityCompetitorGroupSchemaInput, z.core.$ZodTypeInternals<{
        comparisonSignals?: {
            acquirer?: {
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
                    type?: string | null | undefined;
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
            } | null | undefined;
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
            fundingStage?: string | null | undefined;
            marketValuation?: {
                cashAndShortTermInvestmentsUsd?: number | null | undefined;
                closePriceUsd: number;
                computedAt: string;
                ebitdaMargin?: number | null | undefined;
                enterpriseValueUsd?: number | null | undefined;
                evToEbit?: number | null | undefined;
                evToEbitda?: number | null | undefined;
                evToFreeCashFlow?: number | null | undefined;
                evToGrossProfit?: number | null | undefined;
                evToRevenue?: number | null | undefined;
                exchange?: string | null | undefined;
                freeCashFlowMargin?: number | null | undefined;
                grossMargin?: number | null | undefined;
                ltmEbitdaUsd?: number | null | undefined;
                ltmEbitUsd?: number | null | undefined;
                ltmFreeCashFlowUsd?: number | null | undefined;
                ltmGrossProfitUsd?: number | null | undefined;
                ltmNetIncomeUsd?: number | null | undefined;
                ltmOperatingCashFlowUsd?: number | null | undefined;
                ltmRevenueUsd?: number | null | undefined;
                marketCapUsd?: number | null | undefined;
                netDebtUsd?: number | null | undefined;
                netMargin?: number | null | undefined;
                operatingMargin?: number | null | undefined;
                priceDate: string;
                priceSource: string;
                priceStatus: string;
                priceToEarnings?: number | null | undefined;
                revenueGrowthYoy?: number | null | undefined;
                sharesOutstanding?: number | null | undefined;
                ticker: string;
                totalDebtUsd?: number | null | undefined;
            } | null | undefined;
            ownership: string[];
            pricingModel: string[];
            profileStatus?: {
                headline: string;
                isAcquired?: boolean | null | undefined;
                isClosed?: boolean | null | undefined;
                isTerminal?: boolean | null | undefined;
            } | undefined;
            sellsTo: string[];
            short?: string | null | undefined;
            totalRaised?: number | null | undefined;
            website?: string | null | undefined;
        } | null | undefined;
        competitorProduct: {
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
                type?: string | null | undefined;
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
        }[];
        evidenceCount: number;
        matchedOffering: {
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
                type?: string | null | undefined;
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
        }[];
        offeringMatch?: {
            competitorProductId: string;
            offeringId: string;
        }[] | null | undefined;
        provider: {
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
                type?: string | null | undefined;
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
    }, import("./competitor-group.ts").EntityCompetitorGroupSchemaInput>>>;
    content: z.ZodArray<z.ZodType<{
        buyerType: string[];
        category: string[];
        competingAlternative: {
            asOf?: string | null | undefined;
            buyerSignals?: {
                employeeCount?: {
                    asOfDate?: string | null | undefined;
                    fact: {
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
                    };
                    id: string;
                } | null | undefined;
                hq?: {
                    address?: number | null | undefined;
                    addressLine1?: string | null | undefined;
                    addressLine2?: string | null | undefined;
                    association?: {
                        endDate?: string | null | undefined;
                        id: number;
                        isCurrent: boolean;
                        role?: string | null | undefined;
                        startDate?: string | null | undefined;
                    }[] | undefined;
                    city?: {
                        id?: number | null | undefined;
                        name: string;
                    } | null | undefined;
                    country?: {
                        countryCodeChar2?: string | null | undefined;
                        countryCodeChar3?: string | null | undefined;
                        id?: number | null | undefined;
                        name: string;
                        unRegion?: string | null | undefined;
                        unSubregion?: string | null | undefined;
                    } | null | undefined;
                    countryAbbrev?: string | null | undefined;
                    createdAt?: string | null | undefined;
                    fullAddress?: string | null | undefined;
                    id?: number | null | undefined;
                    isCurrent?: boolean | null | undefined;
                    isHq?: boolean | null | undefined;
                    isPrimary?: boolean | null | undefined;
                    latitude?: number | null | undefined;
                    longitude?: number | null | undefined;
                    postalCode?: string | null | undefined;
                    state?: {
                        id?: number | null | undefined;
                        name: string;
                        stateAbbrev?: string | null | undefined;
                    } | null | undefined;
                    stateAbbrev?: string | null | undefined;
                    street?: string | null | undefined;
                    updatedAt?: string | null | undefined;
                } | null | undefined;
                industry: string[];
                short?: string | null | undefined;
                totalRaisedUsd?: number | null | undefined;
            } | null | undefined;
            cohortEnd?: string | null | undefined;
            comparisonSignals?: {
                acquirer?: {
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
                        type?: string | null | undefined;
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
                } | null | undefined;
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
                fundingStage?: string | null | undefined;
                marketValuation?: {
                    cashAndShortTermInvestmentsUsd?: number | null | undefined;
                    closePriceUsd: number;
                    computedAt: string;
                    ebitdaMargin?: number | null | undefined;
                    enterpriseValueUsd?: number | null | undefined;
                    evToEbit?: number | null | undefined;
                    evToEbitda?: number | null | undefined;
                    evToFreeCashFlow?: number | null | undefined;
                    evToGrossProfit?: number | null | undefined;
                    evToRevenue?: number | null | undefined;
                    exchange?: string | null | undefined;
                    freeCashFlowMargin?: number | null | undefined;
                    grossMargin?: number | null | undefined;
                    ltmEbitdaUsd?: number | null | undefined;
                    ltmEbitUsd?: number | null | undefined;
                    ltmFreeCashFlowUsd?: number | null | undefined;
                    ltmGrossProfitUsd?: number | null | undefined;
                    ltmNetIncomeUsd?: number | null | undefined;
                    ltmOperatingCashFlowUsd?: number | null | undefined;
                    ltmRevenueUsd?: number | null | undefined;
                    marketCapUsd?: number | null | undefined;
                    netDebtUsd?: number | null | undefined;
                    netMargin?: number | null | undefined;
                    operatingMargin?: number | null | undefined;
                    priceDate: string;
                    priceSource: string;
                    priceStatus: string;
                    priceToEarnings?: number | null | undefined;
                    revenueGrowthYoy?: number | null | undefined;
                    sharesOutstanding?: number | null | undefined;
                    ticker: string;
                    totalDebtUsd?: number | null | undefined;
                } | null | undefined;
                ownership: string[];
                pricingModel: string[];
                profileStatus?: {
                    headline: string;
                    isAcquired?: boolean | null | undefined;
                    isClosed?: boolean | null | undefined;
                    isTerminal?: boolean | null | undefined;
                } | undefined;
                sellsTo: string[];
                short?: string | null | undefined;
                totalRaised?: number | null | undefined;
                website?: string | null | undefined;
            } | null | undefined;
            counterpartEvidence?: {
                asOf?: string | null | undefined;
                detail?: string | null | undefined;
                id: number;
                isCurrent?: boolean | null | undefined;
                offeringId?: string | null | undefined;
                publicSource?: {
                    lastFetchedAt?: string | null | undefined;
                    publishedAt?: string | null | undefined;
                    recordedAt: string;
                    sourceDetail: string;
                } | null | undefined;
            }[] | null | undefined;
            createdAt?: string | null | undefined;
            detail?: string | null | undefined;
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
                    type?: string | null | undefined;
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
            id?: number | null | undefined;
            isCurrent?: boolean | null | undefined;
            isPrimary?: boolean | null | undefined;
            marketValuation?: {
                cashAndShortTermInvestmentsUsd?: number | null | undefined;
                closePriceUsd: number;
                computedAt: string;
                ebitdaMargin?: number | null | undefined;
                enterpriseValueUsd?: number | null | undefined;
                evToEbit?: number | null | undefined;
                evToEbitda?: number | null | undefined;
                evToFreeCashFlow?: number | null | undefined;
                evToGrossProfit?: number | null | undefined;
                evToRevenue?: number | null | undefined;
                exchange?: string | null | undefined;
                freeCashFlowMargin?: number | null | undefined;
                grossMargin?: number | null | undefined;
                ltmEbitdaUsd?: number | null | undefined;
                ltmEbitUsd?: number | null | undefined;
                ltmFreeCashFlowUsd?: number | null | undefined;
                ltmGrossProfitUsd?: number | null | undefined;
                ltmNetIncomeUsd?: number | null | undefined;
                ltmOperatingCashFlowUsd?: number | null | undefined;
                ltmRevenueUsd?: number | null | undefined;
                marketCapUsd?: number | null | undefined;
                netDebtUsd?: number | null | undefined;
                netMargin?: number | null | undefined;
                operatingMargin?: number | null | undefined;
                priceDate: string;
                priceSource: string;
                priceStatus: string;
                priceToEarnings?: number | null | undefined;
                revenueGrowthYoy?: number | null | undefined;
                sharesOutstanding?: number | null | undefined;
                ticker: string;
                totalDebtUsd?: number | null | undefined;
            } | null | undefined;
            matchedOffering?: {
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
                    type?: string | null | undefined;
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
            }[] | null | undefined;
            offering?: {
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
                    type?: string | null | undefined;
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
            } | null | undefined;
            profileStatus?: {
                headline: string;
                isAcquired?: boolean | null | undefined;
                isClosed?: boolean | null | undefined;
                isTerminal?: boolean | null | undefined;
            } | null | undefined;
            publicSource?: {
                lastFetchedAt?: string | null | undefined;
                publishedAt?: string | null | undefined;
                recordedAt: string;
                sourceDetail: string;
            } | null | undefined;
            relationship: /*elided*/ any[];
            relationshipType: string;
            screenshotUrl?: string | null | undefined;
            screenshotVariant?: {
                contentType: string;
                height: number;
                path: string;
                width: number;
            }[] | null | undefined;
            sourceEntityId?: string | null | undefined;
            targetEntityId?: string | null | undefined;
            updatedAt?: string | null | undefined;
        }[];
        customer: {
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
                type?: string | null | undefined;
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
        }[];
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
                type?: string | null | undefined;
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
        monetization: string[];
        publicSource?: {
            lastFetchedAt?: string | null | undefined;
            publishedAt?: string | null | undefined;
            recordedAt: string;
            sourceDetail: string;
        } | null | undefined;
        relationshipId?: number | null | undefined;
        screenshotUrl?: string | null | undefined;
        short?: string | null | undefined;
        totalCompetitorCount: number;
        totalCustomerCount: number;
        website?: string | null | undefined;
    }, import("./product-service-offering.ts").EntityProductServiceOfferingSchemaInput, z.core.$ZodTypeInternals<{
        buyerType: string[];
        category: string[];
        competingAlternative: {
            asOf?: string | null | undefined;
            buyerSignals?: {
                employeeCount?: {
                    asOfDate?: string | null | undefined;
                    fact: {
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
                    };
                    id: string;
                } | null | undefined;
                hq?: {
                    address?: number | null | undefined;
                    addressLine1?: string | null | undefined;
                    addressLine2?: string | null | undefined;
                    association?: {
                        endDate?: string | null | undefined;
                        id: number;
                        isCurrent: boolean;
                        role?: string | null | undefined;
                        startDate?: string | null | undefined;
                    }[] | undefined;
                    city?: {
                        id?: number | null | undefined;
                        name: string;
                    } | null | undefined;
                    country?: {
                        countryCodeChar2?: string | null | undefined;
                        countryCodeChar3?: string | null | undefined;
                        id?: number | null | undefined;
                        name: string;
                        unRegion?: string | null | undefined;
                        unSubregion?: string | null | undefined;
                    } | null | undefined;
                    countryAbbrev?: string | null | undefined;
                    createdAt?: string | null | undefined;
                    fullAddress?: string | null | undefined;
                    id?: number | null | undefined;
                    isCurrent?: boolean | null | undefined;
                    isHq?: boolean | null | undefined;
                    isPrimary?: boolean | null | undefined;
                    latitude?: number | null | undefined;
                    longitude?: number | null | undefined;
                    postalCode?: string | null | undefined;
                    state?: {
                        id?: number | null | undefined;
                        name: string;
                        stateAbbrev?: string | null | undefined;
                    } | null | undefined;
                    stateAbbrev?: string | null | undefined;
                    street?: string | null | undefined;
                    updatedAt?: string | null | undefined;
                } | null | undefined;
                industry: string[];
                short?: string | null | undefined;
                totalRaisedUsd?: number | null | undefined;
            } | null | undefined;
            cohortEnd?: string | null | undefined;
            comparisonSignals?: {
                acquirer?: {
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
                        type?: string | null | undefined;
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
                } | null | undefined;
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
                fundingStage?: string | null | undefined;
                marketValuation?: {
                    cashAndShortTermInvestmentsUsd?: number | null | undefined;
                    closePriceUsd: number;
                    computedAt: string;
                    ebitdaMargin?: number | null | undefined;
                    enterpriseValueUsd?: number | null | undefined;
                    evToEbit?: number | null | undefined;
                    evToEbitda?: number | null | undefined;
                    evToFreeCashFlow?: number | null | undefined;
                    evToGrossProfit?: number | null | undefined;
                    evToRevenue?: number | null | undefined;
                    exchange?: string | null | undefined;
                    freeCashFlowMargin?: number | null | undefined;
                    grossMargin?: number | null | undefined;
                    ltmEbitdaUsd?: number | null | undefined;
                    ltmEbitUsd?: number | null | undefined;
                    ltmFreeCashFlowUsd?: number | null | undefined;
                    ltmGrossProfitUsd?: number | null | undefined;
                    ltmNetIncomeUsd?: number | null | undefined;
                    ltmOperatingCashFlowUsd?: number | null | undefined;
                    ltmRevenueUsd?: number | null | undefined;
                    marketCapUsd?: number | null | undefined;
                    netDebtUsd?: number | null | undefined;
                    netMargin?: number | null | undefined;
                    operatingMargin?: number | null | undefined;
                    priceDate: string;
                    priceSource: string;
                    priceStatus: string;
                    priceToEarnings?: number | null | undefined;
                    revenueGrowthYoy?: number | null | undefined;
                    sharesOutstanding?: number | null | undefined;
                    ticker: string;
                    totalDebtUsd?: number | null | undefined;
                } | null | undefined;
                ownership: string[];
                pricingModel: string[];
                profileStatus?: {
                    headline: string;
                    isAcquired?: boolean | null | undefined;
                    isClosed?: boolean | null | undefined;
                    isTerminal?: boolean | null | undefined;
                } | undefined;
                sellsTo: string[];
                short?: string | null | undefined;
                totalRaised?: number | null | undefined;
                website?: string | null | undefined;
            } | null | undefined;
            counterpartEvidence?: {
                asOf?: string | null | undefined;
                detail?: string | null | undefined;
                id: number;
                isCurrent?: boolean | null | undefined;
                offeringId?: string | null | undefined;
                publicSource?: {
                    lastFetchedAt?: string | null | undefined;
                    publishedAt?: string | null | undefined;
                    recordedAt: string;
                    sourceDetail: string;
                } | null | undefined;
            }[] | null | undefined;
            createdAt?: string | null | undefined;
            detail?: string | null | undefined;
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
                    type?: string | null | undefined;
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
            id?: number | null | undefined;
            isCurrent?: boolean | null | undefined;
            isPrimary?: boolean | null | undefined;
            marketValuation?: {
                cashAndShortTermInvestmentsUsd?: number | null | undefined;
                closePriceUsd: number;
                computedAt: string;
                ebitdaMargin?: number | null | undefined;
                enterpriseValueUsd?: number | null | undefined;
                evToEbit?: number | null | undefined;
                evToEbitda?: number | null | undefined;
                evToFreeCashFlow?: number | null | undefined;
                evToGrossProfit?: number | null | undefined;
                evToRevenue?: number | null | undefined;
                exchange?: string | null | undefined;
                freeCashFlowMargin?: number | null | undefined;
                grossMargin?: number | null | undefined;
                ltmEbitdaUsd?: number | null | undefined;
                ltmEbitUsd?: number | null | undefined;
                ltmFreeCashFlowUsd?: number | null | undefined;
                ltmGrossProfitUsd?: number | null | undefined;
                ltmNetIncomeUsd?: number | null | undefined;
                ltmOperatingCashFlowUsd?: number | null | undefined;
                ltmRevenueUsd?: number | null | undefined;
                marketCapUsd?: number | null | undefined;
                netDebtUsd?: number | null | undefined;
                netMargin?: number | null | undefined;
                operatingMargin?: number | null | undefined;
                priceDate: string;
                priceSource: string;
                priceStatus: string;
                priceToEarnings?: number | null | undefined;
                revenueGrowthYoy?: number | null | undefined;
                sharesOutstanding?: number | null | undefined;
                ticker: string;
                totalDebtUsd?: number | null | undefined;
            } | null | undefined;
            matchedOffering?: {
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
                    type?: string | null | undefined;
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
            }[] | null | undefined;
            offering?: {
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
                    type?: string | null | undefined;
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
            } | null | undefined;
            profileStatus?: {
                headline: string;
                isAcquired?: boolean | null | undefined;
                isClosed?: boolean | null | undefined;
                isTerminal?: boolean | null | undefined;
            } | null | undefined;
            publicSource?: {
                lastFetchedAt?: string | null | undefined;
                publishedAt?: string | null | undefined;
                recordedAt: string;
                sourceDetail: string;
            } | null | undefined;
            relationship: any[];
            relationshipType: string;
            screenshotUrl?: string | null | undefined;
            screenshotVariant?: {
                contentType: string;
                height: number;
                path: string;
                width: number;
            }[] | null | undefined;
            sourceEntityId?: string | null | undefined;
            targetEntityId?: string | null | undefined;
            updatedAt?: string | null | undefined;
        }[];
        customer: {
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
                type?: string | null | undefined;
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
        }[];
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
                type?: string | null | undefined;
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
        monetization: string[];
        publicSource?: {
            lastFetchedAt?: string | null | undefined;
            publishedAt?: string | null | undefined;
            recordedAt: string;
            sourceDetail: string;
        } | null | undefined;
        relationshipId?: number | null | undefined;
        screenshotUrl?: string | null | undefined;
        short?: string | null | undefined;
        totalCompetitorCount: number;
        totalCustomerCount: number;
        website?: string | null | undefined;
    }, import("./product-service-offering.ts").EntityProductServiceOfferingSchemaInput>>>;
    keyCustomer: z.ZodArray<z.ZodObject<{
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
    }, z.core.$strip>>;
    nextCursor: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    page: z.ZodInt;
    pricingFacet: z.ZodArray<z.ZodString>;
    size: z.ZodInt;
    totalElements: z.ZodNumber;
    totalPages: z.ZodInt;
}, z.core.$strip>;
type EntityProductServiceCatalogDefinition = z.infer<typeof EntityProductServiceCatalogSchemaDefinition>;
export interface EntityProductServiceCatalogSchemaInput extends z.input<typeof EntityProductServiceCatalogSchemaDefinition> {
}
/**
 * Paginated Product/Service catalog for a provider company with batched offering enrichment, bounded competing alternatives, customers, screenshots, and portfolio rails.
 *
 * @openapiSchema EntityProductServiceCatalog
 * @contractShape entity.product-service-catalog
 * @contractRole canonical
 */
export declare const EntityProductServiceCatalogSchema: z.ZodType<EntityProductServiceCatalogDefinition, EntityProductServiceCatalogSchemaInput>;
export type EntityProductServiceCatalog = z.infer<typeof EntityProductServiceCatalogSchema>;
export {};
