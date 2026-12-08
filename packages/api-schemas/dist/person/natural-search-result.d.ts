import { z } from "zod/v4";
declare const PersonNaturalSearchResultSchemaDefinition: z.ZodObject<{
    interpretation: z.ZodType<{
        confidence: "HIGH" | "LOW" | "MEDIUM";
        employerSemanticQuery?: string | null | undefined;
        execution: {
            modeRequested: string;
            modeUsed: string;
        };
        fallbackUsed: boolean;
        filter: {
            additionalAssociation?: {
                entityFilter?: {
                    acceleratorBrand?: string[] | undefined;
                    acceleratorCohort?: string[] | undefined;
                    acceleratorName?: string[] | undefined;
                    acceleratorParticipation?: {
                        acceleratorEntityId: string;
                        detail: {
                            batch: string;
                            program?: string | null | undefined;
                        };
                    }[] | undefined;
                    acceleratorStatus?: string[] | undefined;
                    affinity?: string[] | undefined;
                    closedLast?: boolean | undefined;
                    employeeCountRange?: {
                        matchMode?: string | null | undefined;
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }[] | undefined;
                    entityId?: string[] | undefined;
                    entityName?: string[] | undefined;
                    featured?: boolean | null | undefined;
                    fundraiseActivity?: {
                        amountInvestedRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                        amountRaisedRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                        dateAnnouncedRange?: {
                            max?: string | null | undefined;
                            min?: string | null | undefined;
                        } | null | undefined;
                        dateFundingCompleteRange?: {
                            max?: string | null | undefined;
                            min?: string | null | undefined;
                        } | null | undefined;
                        investedAmountRaisedRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                        investedCompanyName?: string[] | undefined;
                        investedCountry?: string[] | undefined;
                        investedIndustry?: string[] | undefined;
                        investedRound?: string[] | undefined;
                        investorActivity?: {
                            averageAmountInvestedUsdRange?: {
                                max?: number | null | undefined;
                                min?: number | null | undefined;
                            }[] | undefined;
                            largestAmountInvestedUsdRange?: {
                                max?: number | null | undefined;
                                min?: number | null | undefined;
                            }[] | undefined;
                            smallestAmountInvestedUsdRange?: {
                                max?: number | null | undefined;
                                min?: number | null | undefined;
                            }[] | undefined;
                            totalAmountInvestedUsdRange?: {
                                max?: number | null | undefined;
                                min?: number | null | undefined;
                            }[] | undefined;
                            totalInvestmentRange?: {
                                max?: number | null | undefined;
                                min?: number | null | undefined;
                            }[] | undefined;
                        } | undefined;
                        investorEntityId?: string[] | undefined;
                        investorFamilyEntityId?: string[] | undefined;
                        investorName?: string[] | undefined;
                        investorNameMatch?: "any" | "every" | null | undefined;
                        lastRoundYearRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                        rankByInvestmentActivity?: boolean | null | undefined;
                        round?: string[] | undefined;
                        totalRaisedRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                        valuationRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                    } | undefined;
                    hasFundraising?: boolean | null | undefined;
                    headquartersCity?: string[] | undefined;
                    headquartersCountry?: string[] | undefined;
                    headquartersState?: string[] | undefined;
                    industry?: string[] | undefined;
                    investorPopulation?: boolean | null | undefined;
                    letter?: string | null | undefined;
                    location?: string[] | undefined;
                    logoOption?: {
                        sortPriority?: "ANY_LOGO_FIRST" | "NONE" | "REAL_LOGO_FIRST" | undefined;
                    } | undefined;
                    mainProduct?: string[] | undefined;
                    noteworthyOnly?: boolean | undefined;
                    operatingLocation?: {
                        city?: string[] | undefined;
                        latitude?: number | null | undefined;
                        longitude?: number | null | undefined;
                        postalCode?: string[] | undefined;
                        radiusKm?: number | null | undefined;
                        state?: string[] | undefined;
                    } | null | undefined;
                    operatingStatus?: ("Acquired" | "Acquired Subsidiary" | "Closed" | "Closed (Acquihire)" | "Inactive" | "Operating")[] | undefined;
                    originCountry?: string[] | undefined;
                    person?: string[] | undefined;
                    portfolioHeadquartersCity?: string[] | undefined;
                    portfolioHeadquartersCountry?: string[] | undefined;
                    portfolioHeadquartersState?: string[] | undefined;
                    qualityGate?: "COMPANY_LISTING_READY" | "NONE" | undefined;
                    rankByProminence?: boolean | null | undefined;
                    slug?: string[] | undefined;
                    stage?: string[] | undefined;
                    standardizedClassification?: {
                        category: string;
                        code?: number | null | undefined;
                        codeText?: string | null | undefined;
                        edition?: string | null | undefined;
                        hasEdition?: boolean | null | undefined;
                    }[] | undefined;
                    suppressLateStage?: boolean | null | undefined;
                    suppressNonOperating?: boolean | null | undefined;
                    suppressZeroTotalRaised?: boolean | null | undefined;
                    tag?: string[] | undefined;
                    textSearch?: string | null | undefined;
                    typeCustomer?: string[] | undefined;
                    typeInvestor?: string[] | undefined;
                    typeModel?: string[] | undefined;
                    typeOwnership?: string[] | undefined;
                    typeRecord?: ("Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service")[] | undefined;
                    typeRegulatory?: string[] | undefined;
                    typeRevenue?: string[] | undefined;
                    typeTechnologyUsed?: string[] | undefined;
                    uniqueId?: {
                        identifier?: string | null | undefined;
                        idType: string;
                    }[] | undefined;
                    url?: string | null | undefined;
                    urlDomain?: string | null | undefined;
                    urlMatchMode?: "domain" | "hostPath" | null | undefined;
                    urlType?: string | null | undefined;
                    yearFoundedRange?: {
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }[] | undefined;
                } | null | undefined;
                isCurrent?: boolean | null | undefined;
                personTitle?: string[] | undefined;
            } | null | undefined;
            arrayFilter?: {
                amountInvestedRange?: {
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }[] | null | undefined;
                amountRaisedRange?: {
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }[] | null | undefined;
                entityName?: string[] | null | undefined;
                investedCompany?: string[] | null | undefined;
                personTitle?: string[] | null | undefined;
                round?: string[] | null | undefined;
                totalInvestmentCount?: {
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }[] | null | undefined;
                typeRecord?: ("Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service")[] | null | undefined;
            } | undefined;
            entityFilter?: {
                acceleratorBrand?: string[] | undefined;
                acceleratorCohort?: string[] | undefined;
                acceleratorName?: string[] | undefined;
                acceleratorParticipation?: {
                    acceleratorEntityId: string;
                    detail: {
                        batch: string;
                        program?: string | null | undefined;
                    };
                }[] | undefined;
                acceleratorStatus?: string[] | undefined;
                affinity?: string[] | undefined;
                closedLast?: boolean | undefined;
                employeeCountRange?: {
                    matchMode?: string | null | undefined;
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }[] | undefined;
                entityId?: string[] | undefined;
                entityName?: string[] | undefined;
                featured?: boolean | null | undefined;
                fundraiseActivity?: {
                    amountInvestedRange?: {
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }[] | undefined;
                    amountRaisedRange?: {
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }[] | undefined;
                    dateAnnouncedRange?: {
                        max?: string | null | undefined;
                        min?: string | null | undefined;
                    } | null | undefined;
                    dateFundingCompleteRange?: {
                        max?: string | null | undefined;
                        min?: string | null | undefined;
                    } | null | undefined;
                    investedAmountRaisedRange?: {
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }[] | undefined;
                    investedCompanyName?: string[] | undefined;
                    investedCountry?: string[] | undefined;
                    investedIndustry?: string[] | undefined;
                    investedRound?: string[] | undefined;
                    investorActivity?: {
                        averageAmountInvestedUsdRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                        largestAmountInvestedUsdRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                        smallestAmountInvestedUsdRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                        totalAmountInvestedUsdRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                        totalInvestmentRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                    } | undefined;
                    investorEntityId?: string[] | undefined;
                    investorFamilyEntityId?: string[] | undefined;
                    investorName?: string[] | undefined;
                    investorNameMatch?: "any" | "every" | null | undefined;
                    lastRoundYearRange?: {
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }[] | undefined;
                    rankByInvestmentActivity?: boolean | null | undefined;
                    round?: string[] | undefined;
                    totalRaisedRange?: {
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }[] | undefined;
                    valuationRange?: {
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }[] | undefined;
                } | undefined;
                hasFundraising?: boolean | null | undefined;
                headquartersCity?: string[] | undefined;
                headquartersCountry?: string[] | undefined;
                headquartersState?: string[] | undefined;
                industry?: string[] | undefined;
                investorPopulation?: boolean | null | undefined;
                letter?: string | null | undefined;
                location?: string[] | undefined;
                logoOption?: {
                    sortPriority?: "ANY_LOGO_FIRST" | "NONE" | "REAL_LOGO_FIRST" | undefined;
                } | undefined;
                mainProduct?: string[] | undefined;
                noteworthyOnly?: boolean | undefined;
                operatingLocation?: {
                    city?: string[] | undefined;
                    latitude?: number | null | undefined;
                    longitude?: number | null | undefined;
                    postalCode?: string[] | undefined;
                    radiusKm?: number | null | undefined;
                    state?: string[] | undefined;
                } | null | undefined;
                operatingStatus?: ("Acquired" | "Acquired Subsidiary" | "Closed" | "Closed (Acquihire)" | "Inactive" | "Operating")[] | undefined;
                originCountry?: string[] | undefined;
                person?: string[] | undefined;
                portfolioHeadquartersCity?: string[] | undefined;
                portfolioHeadquartersCountry?: string[] | undefined;
                portfolioHeadquartersState?: string[] | undefined;
                qualityGate?: "COMPANY_LISTING_READY" | "NONE" | undefined;
                rankByProminence?: boolean | null | undefined;
                slug?: string[] | undefined;
                stage?: string[] | undefined;
                standardizedClassification?: {
                    category: string;
                    code?: number | null | undefined;
                    codeText?: string | null | undefined;
                    edition?: string | null | undefined;
                    hasEdition?: boolean | null | undefined;
                }[] | undefined;
                suppressLateStage?: boolean | null | undefined;
                suppressNonOperating?: boolean | null | undefined;
                suppressZeroTotalRaised?: boolean | null | undefined;
                tag?: string[] | undefined;
                textSearch?: string | null | undefined;
                typeCustomer?: string[] | undefined;
                typeInvestor?: string[] | undefined;
                typeModel?: string[] | undefined;
                typeOwnership?: string[] | undefined;
                typeRecord?: ("Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service")[] | undefined;
                typeRegulatory?: string[] | undefined;
                typeRevenue?: string[] | undefined;
                typeTechnologyUsed?: string[] | undefined;
                uniqueId?: {
                    identifier?: string | null | undefined;
                    idType: string;
                }[] | undefined;
                url?: string | null | undefined;
                urlDomain?: string | null | undefined;
                urlMatchMode?: "domain" | "hostPath" | null | undefined;
                urlType?: string | null | undefined;
                yearFoundedRange?: {
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }[] | undefined;
            } | undefined;
            entityId?: string | null | undefined;
            entitySlug?: string | null | undefined;
            firstName?: string | null | undefined;
            hasRealPhoto?: boolean | null | undefined;
            includeAddress?: boolean | null | undefined;
            includeUrl?: boolean | null | undefined;
            investorActivity?: {
                averageAmountInvestedUsdRange?: {
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }[] | undefined;
                largestAmountInvestedUsdRange?: {
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }[] | undefined;
                smallestAmountInvestedUsdRange?: {
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }[] | undefined;
                totalAmountInvestedUsdRange?: {
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }[] | undefined;
                totalInvestmentRange?: {
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }[] | undefined;
            } | undefined;
            isCurrent?: boolean | null | undefined;
            lastName?: string | null | undefined;
            leadInvestorOnly?: boolean | undefined;
            letter?: string | null | undefined;
            nameQuery?: string | null | undefined;
            personId?: string[] | undefined;
            personName?: string[] | undefined;
            rankByEmployer?: boolean | null | undefined;
            role?: string | null | undefined;
            search?: string | null | undefined;
            semanticQuery?: string | null | undefined;
            status?: string | null | undefined;
            tenure?: "ANY" | "CURRENT" | "PAST" | null | undefined;
        };
        interpretation: string;
        sort: {
            order: {
                descending: boolean;
                field: "AMOUNT_INVESTED" | "CREATED_AT" | "FIRST_NAME" | "FULL_NAME" | "GENDER" | "ID" | "LAST_NAME" | "SLUG" | "STATUS" | "TOTAL_INVESTMENTS" | "UPDATED_AT";
                sortKey?: string | null | undefined;
            }[];
            relevance?: "keyword" | "semantic" | null | undefined;
        };
        unsupported?: string | null | undefined;
    }, import("./search-interpretation.ts").PersonSearchInterpretationSchemaInput, z.core.$ZodTypeInternals<{
        confidence: "HIGH" | "LOW" | "MEDIUM";
        employerSemanticQuery?: string | null | undefined;
        execution: {
            modeRequested: string;
            modeUsed: string;
        };
        fallbackUsed: boolean;
        filter: {
            additionalAssociation?: {
                entityFilter?: {
                    acceleratorBrand?: string[] | undefined;
                    acceleratorCohort?: string[] | undefined;
                    acceleratorName?: string[] | undefined;
                    acceleratorParticipation?: {
                        acceleratorEntityId: string;
                        detail: {
                            batch: string;
                            program?: string | null | undefined;
                        };
                    }[] | undefined;
                    acceleratorStatus?: string[] | undefined;
                    affinity?: string[] | undefined;
                    closedLast?: boolean | undefined;
                    employeeCountRange?: {
                        matchMode?: string | null | undefined;
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }[] | undefined;
                    entityId?: string[] | undefined;
                    entityName?: string[] | undefined;
                    featured?: boolean | null | undefined;
                    fundraiseActivity?: {
                        amountInvestedRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                        amountRaisedRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                        dateAnnouncedRange?: {
                            max?: string | null | undefined;
                            min?: string | null | undefined;
                        } | null | undefined;
                        dateFundingCompleteRange?: {
                            max?: string | null | undefined;
                            min?: string | null | undefined;
                        } | null | undefined;
                        investedAmountRaisedRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                        investedCompanyName?: string[] | undefined;
                        investedCountry?: string[] | undefined;
                        investedIndustry?: string[] | undefined;
                        investedRound?: string[] | undefined;
                        investorActivity?: {
                            averageAmountInvestedUsdRange?: {
                                max?: number | null | undefined;
                                min?: number | null | undefined;
                            }[] | undefined;
                            largestAmountInvestedUsdRange?: {
                                max?: number | null | undefined;
                                min?: number | null | undefined;
                            }[] | undefined;
                            smallestAmountInvestedUsdRange?: {
                                max?: number | null | undefined;
                                min?: number | null | undefined;
                            }[] | undefined;
                            totalAmountInvestedUsdRange?: {
                                max?: number | null | undefined;
                                min?: number | null | undefined;
                            }[] | undefined;
                            totalInvestmentRange?: {
                                max?: number | null | undefined;
                                min?: number | null | undefined;
                            }[] | undefined;
                        } | undefined;
                        investorEntityId?: string[] | undefined;
                        investorFamilyEntityId?: string[] | undefined;
                        investorName?: string[] | undefined;
                        investorNameMatch?: "any" | "every" | null | undefined;
                        lastRoundYearRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                        rankByInvestmentActivity?: boolean | null | undefined;
                        round?: string[] | undefined;
                        totalRaisedRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                        valuationRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                    } | undefined;
                    hasFundraising?: boolean | null | undefined;
                    headquartersCity?: string[] | undefined;
                    headquartersCountry?: string[] | undefined;
                    headquartersState?: string[] | undefined;
                    industry?: string[] | undefined;
                    investorPopulation?: boolean | null | undefined;
                    letter?: string | null | undefined;
                    location?: string[] | undefined;
                    logoOption?: {
                        sortPriority?: "ANY_LOGO_FIRST" | "NONE" | "REAL_LOGO_FIRST" | undefined;
                    } | undefined;
                    mainProduct?: string[] | undefined;
                    noteworthyOnly?: boolean | undefined;
                    operatingLocation?: {
                        city?: string[] | undefined;
                        latitude?: number | null | undefined;
                        longitude?: number | null | undefined;
                        postalCode?: string[] | undefined;
                        radiusKm?: number | null | undefined;
                        state?: string[] | undefined;
                    } | null | undefined;
                    operatingStatus?: ("Acquired" | "Acquired Subsidiary" | "Closed" | "Closed (Acquihire)" | "Inactive" | "Operating")[] | undefined;
                    originCountry?: string[] | undefined;
                    person?: string[] | undefined;
                    portfolioHeadquartersCity?: string[] | undefined;
                    portfolioHeadquartersCountry?: string[] | undefined;
                    portfolioHeadquartersState?: string[] | undefined;
                    qualityGate?: "COMPANY_LISTING_READY" | "NONE" | undefined;
                    rankByProminence?: boolean | null | undefined;
                    slug?: string[] | undefined;
                    stage?: string[] | undefined;
                    standardizedClassification?: {
                        category: string;
                        code?: number | null | undefined;
                        codeText?: string | null | undefined;
                        edition?: string | null | undefined;
                        hasEdition?: boolean | null | undefined;
                    }[] | undefined;
                    suppressLateStage?: boolean | null | undefined;
                    suppressNonOperating?: boolean | null | undefined;
                    suppressZeroTotalRaised?: boolean | null | undefined;
                    tag?: string[] | undefined;
                    textSearch?: string | null | undefined;
                    typeCustomer?: string[] | undefined;
                    typeInvestor?: string[] | undefined;
                    typeModel?: string[] | undefined;
                    typeOwnership?: string[] | undefined;
                    typeRecord?: ("Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service")[] | undefined;
                    typeRegulatory?: string[] | undefined;
                    typeRevenue?: string[] | undefined;
                    typeTechnologyUsed?: string[] | undefined;
                    uniqueId?: {
                        identifier?: string | null | undefined;
                        idType: string;
                    }[] | undefined;
                    url?: string | null | undefined;
                    urlDomain?: string | null | undefined;
                    urlMatchMode?: "domain" | "hostPath" | null | undefined;
                    urlType?: string | null | undefined;
                    yearFoundedRange?: {
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }[] | undefined;
                } | null | undefined;
                isCurrent?: boolean | null | undefined;
                personTitle?: string[] | undefined;
            } | null | undefined;
            arrayFilter?: {
                amountInvestedRange?: {
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }[] | null | undefined;
                amountRaisedRange?: {
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }[] | null | undefined;
                entityName?: string[] | null | undefined;
                investedCompany?: string[] | null | undefined;
                personTitle?: string[] | null | undefined;
                round?: string[] | null | undefined;
                totalInvestmentCount?: {
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }[] | null | undefined;
                typeRecord?: ("Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service")[] | null | undefined;
            } | undefined;
            entityFilter?: {
                acceleratorBrand?: string[] | undefined;
                acceleratorCohort?: string[] | undefined;
                acceleratorName?: string[] | undefined;
                acceleratorParticipation?: {
                    acceleratorEntityId: string;
                    detail: {
                        batch: string;
                        program?: string | null | undefined;
                    };
                }[] | undefined;
                acceleratorStatus?: string[] | undefined;
                affinity?: string[] | undefined;
                closedLast?: boolean | undefined;
                employeeCountRange?: {
                    matchMode?: string | null | undefined;
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }[] | undefined;
                entityId?: string[] | undefined;
                entityName?: string[] | undefined;
                featured?: boolean | null | undefined;
                fundraiseActivity?: {
                    amountInvestedRange?: {
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }[] | undefined;
                    amountRaisedRange?: {
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }[] | undefined;
                    dateAnnouncedRange?: {
                        max?: string | null | undefined;
                        min?: string | null | undefined;
                    } | null | undefined;
                    dateFundingCompleteRange?: {
                        max?: string | null | undefined;
                        min?: string | null | undefined;
                    } | null | undefined;
                    investedAmountRaisedRange?: {
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }[] | undefined;
                    investedCompanyName?: string[] | undefined;
                    investedCountry?: string[] | undefined;
                    investedIndustry?: string[] | undefined;
                    investedRound?: string[] | undefined;
                    investorActivity?: {
                        averageAmountInvestedUsdRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                        largestAmountInvestedUsdRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                        smallestAmountInvestedUsdRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                        totalAmountInvestedUsdRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                        totalInvestmentRange?: {
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }[] | undefined;
                    } | undefined;
                    investorEntityId?: string[] | undefined;
                    investorFamilyEntityId?: string[] | undefined;
                    investorName?: string[] | undefined;
                    investorNameMatch?: "any" | "every" | null | undefined;
                    lastRoundYearRange?: {
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }[] | undefined;
                    rankByInvestmentActivity?: boolean | null | undefined;
                    round?: string[] | undefined;
                    totalRaisedRange?: {
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }[] | undefined;
                    valuationRange?: {
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }[] | undefined;
                } | undefined;
                hasFundraising?: boolean | null | undefined;
                headquartersCity?: string[] | undefined;
                headquartersCountry?: string[] | undefined;
                headquartersState?: string[] | undefined;
                industry?: string[] | undefined;
                investorPopulation?: boolean | null | undefined;
                letter?: string | null | undefined;
                location?: string[] | undefined;
                logoOption?: {
                    sortPriority?: "ANY_LOGO_FIRST" | "NONE" | "REAL_LOGO_FIRST" | undefined;
                } | undefined;
                mainProduct?: string[] | undefined;
                noteworthyOnly?: boolean | undefined;
                operatingLocation?: {
                    city?: string[] | undefined;
                    latitude?: number | null | undefined;
                    longitude?: number | null | undefined;
                    postalCode?: string[] | undefined;
                    radiusKm?: number | null | undefined;
                    state?: string[] | undefined;
                } | null | undefined;
                operatingStatus?: ("Acquired" | "Acquired Subsidiary" | "Closed" | "Closed (Acquihire)" | "Inactive" | "Operating")[] | undefined;
                originCountry?: string[] | undefined;
                person?: string[] | undefined;
                portfolioHeadquartersCity?: string[] | undefined;
                portfolioHeadquartersCountry?: string[] | undefined;
                portfolioHeadquartersState?: string[] | undefined;
                qualityGate?: "COMPANY_LISTING_READY" | "NONE" | undefined;
                rankByProminence?: boolean | null | undefined;
                slug?: string[] | undefined;
                stage?: string[] | undefined;
                standardizedClassification?: {
                    category: string;
                    code?: number | null | undefined;
                    codeText?: string | null | undefined;
                    edition?: string | null | undefined;
                    hasEdition?: boolean | null | undefined;
                }[] | undefined;
                suppressLateStage?: boolean | null | undefined;
                suppressNonOperating?: boolean | null | undefined;
                suppressZeroTotalRaised?: boolean | null | undefined;
                tag?: string[] | undefined;
                textSearch?: string | null | undefined;
                typeCustomer?: string[] | undefined;
                typeInvestor?: string[] | undefined;
                typeModel?: string[] | undefined;
                typeOwnership?: string[] | undefined;
                typeRecord?: ("Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service")[] | undefined;
                typeRegulatory?: string[] | undefined;
                typeRevenue?: string[] | undefined;
                typeTechnologyUsed?: string[] | undefined;
                uniqueId?: {
                    identifier?: string | null | undefined;
                    idType: string;
                }[] | undefined;
                url?: string | null | undefined;
                urlDomain?: string | null | undefined;
                urlMatchMode?: "domain" | "hostPath" | null | undefined;
                urlType?: string | null | undefined;
                yearFoundedRange?: {
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }[] | undefined;
            } | undefined;
            entityId?: string | null | undefined;
            entitySlug?: string | null | undefined;
            firstName?: string | null | undefined;
            hasRealPhoto?: boolean | null | undefined;
            includeAddress?: boolean | null | undefined;
            includeUrl?: boolean | null | undefined;
            investorActivity?: {
                averageAmountInvestedUsdRange?: {
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }[] | undefined;
                largestAmountInvestedUsdRange?: {
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }[] | undefined;
                smallestAmountInvestedUsdRange?: {
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }[] | undefined;
                totalAmountInvestedUsdRange?: {
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }[] | undefined;
                totalInvestmentRange?: {
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }[] | undefined;
            } | undefined;
            isCurrent?: boolean | null | undefined;
            lastName?: string | null | undefined;
            leadInvestorOnly?: boolean | undefined;
            letter?: string | null | undefined;
            nameQuery?: string | null | undefined;
            personId?: string[] | undefined;
            personName?: string[] | undefined;
            rankByEmployer?: boolean | null | undefined;
            role?: string | null | undefined;
            search?: string | null | undefined;
            semanticQuery?: string | null | undefined;
            status?: string | null | undefined;
            tenure?: "ANY" | "CURRENT" | "PAST" | null | undefined;
        };
        interpretation: string;
        sort: {
            order: {
                descending: boolean;
                field: "AMOUNT_INVESTED" | "CREATED_AT" | "FIRST_NAME" | "FULL_NAME" | "GENDER" | "ID" | "LAST_NAME" | "SLUG" | "STATUS" | "TOTAL_INVESTMENTS" | "UPDATED_AT";
                sortKey?: string | null | undefined;
            }[];
            relevance?: "keyword" | "semantic" | null | undefined;
        };
        unsupported?: string | null | undefined;
    }, import("./search-interpretation.ts").PersonSearchInterpretationSchemaInput>>;
    investment: z.ZodArray<z.ZodType<{
        evidence: {
            fundManagerRelationshipSource?: {
                changedAt?: string | null | undefined;
                dataSourceUpdatedAt?: string | null | undefined;
                pendingApproval?: number | null | undefined;
                sourceId?: string | null | undefined;
                status?: string | null | undefined;
            } | null | undefined;
            fundraiseTransaction: {
                amountRaised?: number | null | undefined;
                createdAt?: string | null | undefined;
                currency?: string | null | undefined;
                dataConfidence?: "High" | "Low" | "Medium" | "Verified" | null | undefined;
                dateAnnounced?: string | null | undefined;
                dateFundingComplete?: string | null | undefined;
                dateInvestorExit?: string | null | undefined;
                entity?: {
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
                    } | null | undefined;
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
                        applicability?: "NOT_APPLICABLE" | "RECORDED" | "UNKNOWN" | null | undefined;
                        currency?: string | null | undefined;
                        currentValuation?: {
                            amount: string;
                            asOfDate?: string | null | undefined;
                            basis?: "postMoney" | "preMoney" | "reported" | null | undefined;
                            currency?: string | null | undefined;
                            postMoneyUsd?: string | null | undefined;
                            referenceValue?: string | null | undefined;
                            source: "fundraiseRound" | "researchDetail";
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
                } | null | undefined;
                financialInstrumentType?: "Bond" | "Common Stock" | "Convertible Note" | "Grant" | "Loan" | "Other Debt" | "Other Equity" | "Preferred Stock" | "SAFE" | "Token" | null | undefined;
                id: string;
                investor?: {
                    amountInvested?: number | null | undefined;
                    createdAt: string;
                    financialInstrumentType?: "Bond" | "Common Stock" | "Convertible Note" | "Grant" | "Loan" | "Other Debt" | "Other Equity" | "Preferred Stock" | "SAFE" | "Token" | null | undefined;
                    id: string;
                    investor: {
                        entityId?: string | null | undefined;
                        personId?: string | null | undefined;
                    };
                    investorName?: string | null | undefined;
                    investorSlug?: string | null | undefined;
                    leadInvestor: boolean;
                    publicSource?: {
                        lastFetchedAt?: string | null | undefined;
                        publishedAt?: string | null | undefined;
                        recordedAt: string;
                        sourceDetail: string;
                    } | null | undefined;
                    transactionId: string;
                    updatedAt: string;
                }[] | null | undefined;
                investorAttribution?: {
                    amountInvested?: number | null | undefined;
                    attributionType: "direct" | "managedFund";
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
                investorCount?: number | null | undefined;
                publicSource?: {
                    lastFetchedAt?: string | null | undefined;
                    publishedAt?: string | null | undefined;
                    recordedAt: string;
                    sourceDetail: string;
                } | null | undefined;
                rawInvestorCount?: number | null | undefined;
                rawRoundLabel?: string | null | undefined;
                round?: string | null | undefined;
                roundType?: string | null | undefined;
                sourceAttribution: {
                    amountInvested?: number | null | undefined;
                    attributionType: "direct" | "managedFund";
                    beneficialEntityId?: string | null | undefined;
                    fundManagerRelationshipId?: number | null | undefined;
                    joinId: string;
                    leadInvestor: boolean;
                    recordedEntityId?: string | null | undefined;
                    round?: {
                        round: string;
                    } | null | undefined;
                    transactionId: string;
                }[];
                unsupportedField?: ("amountRaised" | "currency" | "dateAnnounced" | "dateFundingComplete" | "dateInvestorExit" | "financialInstrumentType" | "investorCount" | "round" | "roundType" | "status" | "valuationPostMoney" | "valuationPreMoney")[] | undefined;
                updatedAt?: string | null | undefined;
                valuationPostMoney?: number | null | undefined;
                valuationPreMoney?: number | null | undefined;
            };
            fundraiseTransactionSource?: {
                changedAt?: string | null | undefined;
                dataSourceUpdatedAt?: string | null | undefined;
                pendingApproval?: number | null | undefined;
                sourceId?: string | null | undefined;
                status?: string | null | undefined;
            } | null | undefined;
            investorJoinSource?: {
                changedAt?: string | null | undefined;
                dataSourceUpdatedAt?: string | null | undefined;
                pendingApproval?: number | null | undefined;
                sourceId?: string | null | undefined;
                status?: string | null | undefined;
            } | null | undefined;
        };
        investor: {
            entityId?: string | null | undefined;
            personId?: string | null | undefined;
        };
        semanticMatch?: {
            computedAt: string;
            cosineDistance: number;
            cosineScore: number;
            modelVersion: string;
            rank: number;
            sourceHash: string;
            sourceId: string;
            sourceType: string;
        } | null | undefined;
    }, import("../search/investment.ts").SearchInvestmentSchemaInput, z.core.$ZodTypeInternals<{
        evidence: {
            fundManagerRelationshipSource?: {
                changedAt?: string | null | undefined;
                dataSourceUpdatedAt?: string | null | undefined;
                pendingApproval?: number | null | undefined;
                sourceId?: string | null | undefined;
                status?: string | null | undefined;
            } | null | undefined;
            fundraiseTransaction: {
                amountRaised?: number | null | undefined;
                createdAt?: string | null | undefined;
                currency?: string | null | undefined;
                dataConfidence?: "High" | "Low" | "Medium" | "Verified" | null | undefined;
                dateAnnounced?: string | null | undefined;
                dateFundingComplete?: string | null | undefined;
                dateInvestorExit?: string | null | undefined;
                entity?: {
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
                    } | null | undefined;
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
                        applicability?: "NOT_APPLICABLE" | "RECORDED" | "UNKNOWN" | null | undefined;
                        currency?: string | null | undefined;
                        currentValuation?: {
                            amount: string;
                            asOfDate?: string | null | undefined;
                            basis?: "postMoney" | "preMoney" | "reported" | null | undefined;
                            currency?: string | null | undefined;
                            postMoneyUsd?: string | null | undefined;
                            referenceValue?: string | null | undefined;
                            source: "fundraiseRound" | "researchDetail";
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
                } | null | undefined;
                financialInstrumentType?: "Bond" | "Common Stock" | "Convertible Note" | "Grant" | "Loan" | "Other Debt" | "Other Equity" | "Preferred Stock" | "SAFE" | "Token" | null | undefined;
                id: string;
                investor?: {
                    amountInvested?: number | null | undefined;
                    createdAt: string;
                    financialInstrumentType?: "Bond" | "Common Stock" | "Convertible Note" | "Grant" | "Loan" | "Other Debt" | "Other Equity" | "Preferred Stock" | "SAFE" | "Token" | null | undefined;
                    id: string;
                    investor: {
                        entityId?: string | null | undefined;
                        personId?: string | null | undefined;
                    };
                    investorName?: string | null | undefined;
                    investorSlug?: string | null | undefined;
                    leadInvestor: boolean;
                    publicSource?: {
                        lastFetchedAt?: string | null | undefined;
                        publishedAt?: string | null | undefined;
                        recordedAt: string;
                        sourceDetail: string;
                    } | null | undefined;
                    transactionId: string;
                    updatedAt: string;
                }[] | null | undefined;
                investorAttribution?: {
                    amountInvested?: number | null | undefined;
                    attributionType: "direct" | "managedFund";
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
                investorCount?: number | null | undefined;
                publicSource?: {
                    lastFetchedAt?: string | null | undefined;
                    publishedAt?: string | null | undefined;
                    recordedAt: string;
                    sourceDetail: string;
                } | null | undefined;
                rawInvestorCount?: number | null | undefined;
                rawRoundLabel?: string | null | undefined;
                round?: string | null | undefined;
                roundType?: string | null | undefined;
                sourceAttribution: {
                    amountInvested?: number | null | undefined;
                    attributionType: "direct" | "managedFund";
                    beneficialEntityId?: string | null | undefined;
                    fundManagerRelationshipId?: number | null | undefined;
                    joinId: string;
                    leadInvestor: boolean;
                    recordedEntityId?: string | null | undefined;
                    round?: {
                        round: string;
                    } | null | undefined;
                    transactionId: string;
                }[];
                unsupportedField?: ("amountRaised" | "currency" | "dateAnnounced" | "dateFundingComplete" | "dateInvestorExit" | "financialInstrumentType" | "investorCount" | "round" | "roundType" | "status" | "valuationPostMoney" | "valuationPreMoney")[] | undefined;
                updatedAt?: string | null | undefined;
                valuationPostMoney?: number | null | undefined;
                valuationPreMoney?: number | null | undefined;
            };
            fundraiseTransactionSource?: {
                changedAt?: string | null | undefined;
                dataSourceUpdatedAt?: string | null | undefined;
                pendingApproval?: number | null | undefined;
                sourceId?: string | null | undefined;
                status?: string | null | undefined;
            } | null | undefined;
            investorJoinSource?: {
                changedAt?: string | null | undefined;
                dataSourceUpdatedAt?: string | null | undefined;
                pendingApproval?: number | null | undefined;
                sourceId?: string | null | undefined;
                status?: string | null | undefined;
            } | null | undefined;
        };
        investor: {
            entityId?: string | null | undefined;
            personId?: string | null | undefined;
        };
        semanticMatch?: {
            computedAt: string;
            cosineDistance: number;
            cosineScore: number;
            modelVersion: string;
            rank: number;
            sourceHash: string;
            sourceId: string;
            sourceType: string;
        } | null | undefined;
    }, import("../search/investment.ts").SearchInvestmentSchemaInput>>>;
    personLead: z.ZodBoolean;
    profile: z.ZodArray<z.ZodType<{
        currentCompany?: string | null | undefined;
        headline?: string | null | undefined;
        id: string;
        location?: string | null | undefined;
        name: string;
        named: string;
        organizationEvidence?: "headline" | "none" | "profile" | null | undefined;
        photoUrl?: string | null | undefined;
        profileUrl: string;
        slug: string;
    }, import("../search/person-profile.ts").SearchPersonProfileSchemaInput, z.core.$ZodTypeInternals<{
        currentCompany?: string | null | undefined;
        headline?: string | null | undefined;
        id: string;
        location?: string | null | undefined;
        name: string;
        named: string;
        organizationEvidence?: "headline" | "none" | "profile" | null | undefined;
        photoUrl?: string | null | undefined;
        profileUrl: string;
        slug: string;
    }, import("../search/person-profile.ts").SearchPersonProfileSchemaInput>>>;
    result: z.ZodType<{
        content: {
            createdAt?: string | null | undefined;
            gender?: string | null | undefined;
            id: string;
            image: {
                isMonogram: boolean;
                picture?: string | null | undefined;
                pictureVariant?: {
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
                type?: "formerName" | "maidenName" | "stageName" | null | undefined;
            }[];
            nameDisplay: string;
            nameFirst?: string | null | undefined;
            nameFull: string;
            nameLast?: string | null | undefined;
            nameMiddle?: string | null | undefined;
            nickname?: string | null | undefined;
            publicId?: string | null | undefined;
            semanticMatch?: {
                computedAt: string;
                cosineDistance: number;
                cosineScore: number;
                modelVersion: string;
                rank: number;
                sourceHash: string;
                sourceId: string;
                sourceType: string;
            } | null | undefined;
            slug: string;
            suffix?: string | null | undefined;
            text: {
                expanded?: string | null | undefined;
                generatedDescription?: string | null | undefined;
                short?: string | null | undefined;
            };
            updatedAt?: string | null | undefined;
            urlLink?: {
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
            }[] | null | undefined;
        }[];
        number: number;
        size: number;
        totalElements: number;
        totalPages: number;
    }, import("../pagination/schemas.ts").PageResultPersonSchemaInput, z.core.$ZodTypeInternals<{
        content: {
            createdAt?: string | null | undefined;
            gender?: string | null | undefined;
            id: string;
            image: {
                isMonogram: boolean;
                picture?: string | null | undefined;
                pictureVariant?: {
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
                type?: "formerName" | "maidenName" | "stageName" | null | undefined;
            }[];
            nameDisplay: string;
            nameFirst?: string | null | undefined;
            nameFull: string;
            nameLast?: string | null | undefined;
            nameMiddle?: string | null | undefined;
            nickname?: string | null | undefined;
            publicId?: string | null | undefined;
            semanticMatch?: {
                computedAt: string;
                cosineDistance: number;
                cosineScore: number;
                modelVersion: string;
                rank: number;
                sourceHash: string;
                sourceId: string;
                sourceType: string;
            } | null | undefined;
            slug: string;
            suffix?: string | null | undefined;
            text: {
                expanded?: string | null | undefined;
                generatedDescription?: string | null | undefined;
                short?: string | null | undefined;
            };
            updatedAt?: string | null | undefined;
            urlLink?: {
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
            }[] | null | undefined;
        }[];
        number: number;
        size: number;
        totalElements: number;
        totalPages: number;
    }, import("../pagination/schemas.ts").PageResultPersonSchemaInput>>;
    searchRequestId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
}, z.core.$strip>;
type PersonNaturalSearchResultDefinition = z.infer<typeof PersonNaturalSearchResultSchemaDefinition>;
export interface PersonNaturalSearchResultSchemaInput extends z.input<typeof PersonNaturalSearchResultSchemaDefinition> {
}
/**
 * Result of a natural-language people search: how the query was interpreted, and the resulting page of people.
 *
 * @openapiSchema PersonNaturalSearchResult
 * @endpoint GET /v1/search/link
 * @endpoint GET /v1/search/link/jobs/{jobId}
 * @endpoint GET /v1/search/shared/{id}
 * @endpoint GET /v1/search/shared/slug/{slug}
 * @endpoint POST /v1/search
 * @endpoint POST /v1/search/natural/people
 * @endpoint POST /v1/search/shared
 * @usedBySchema FederatedSearchSchema
 * @contractShape person.natural-search-result
 * @contractRole canonical
 */
export declare const PersonNaturalSearchResultSchema: z.ZodType<PersonNaturalSearchResultDefinition, PersonNaturalSearchResultSchemaInput>;
export type PersonNaturalSearchResult = z.infer<typeof PersonNaturalSearchResultSchema>;
export {};
//# sourceMappingURL=natural-search-result.d.ts.map