import { z } from "zod/v4";
declare const SharedSearchSchemaDefinition: z.ZodObject<{
    canonicalSlug: z.ZodString;
    publication: z.ZodType<{
        createdAt: string;
        id: string;
        query: string;
        slug: string;
    }, import("./search-list.ts").SharedSearchListSchemaInput, z.core.$ZodTypeInternals<{
        createdAt: string;
        id: string;
        query: string;
        slug: string;
    }, import("./search-list.ts").SharedSearchListSchemaInput>>;
    result: z.ZodType<{
        entity: {
            answer?: {
                citation: {
                    entityId: string;
                    source: string;
                    sourceId: string;
                }[];
                confidence: "HIGH" | "LOW" | "MEDIUM";
                description?: string | null | undefined;
                heading?: string | null | undefined;
                paragraph: {
                    citation: {
                        entityId: string;
                        source: string;
                        sourceId: string;
                    }[];
                    text: string;
                    topic?: string | null | undefined;
                    webSource?: {
                        title: string;
                        url: string;
                    }[] | undefined;
                }[];
                relatedQuery: string[];
                shareable: boolean;
                text: string;
                title?: string | null | undefined;
            } | null | undefined;
            filing?: {
                enrichmentRunId?: string | null | undefined;
                entityId: string;
            }[] | null | undefined;
            hiddenNonOperatingCount?: number | null | undefined;
            interpretation: {
                confidence: "HIGH" | "LOW" | "MEDIUM";
                execution: {
                    modeRequested: string;
                    modeUsed: string;
                };
                fallbackUsed: boolean;
                filter: {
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
                    semanticQuery?: string | null | undefined;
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
                };
                intent: "comparison" | "discovery" | "peer" | "profile";
                interpretation: string;
                personAssociation?: {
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
                } | null | undefined;
                profileUnresolved?: boolean | undefined;
                sort: {
                    order: {
                        descending: boolean;
                        field: string;
                        sortKey?: string | null | undefined;
                    }[];
                    relevance?: "keyword" | "semantic" | null | undefined;
                };
                subjectEntityName: string[];
                unsupported?: string | null | undefined;
            };
            investment: {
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
            }[];
            joinedEntityId?: string[] | null | undefined;
            judgment: {
                entityId: string;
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
                probability: number;
                webUrl: string[];
            }[];
            passage: {
                entityId: string;
                label: string;
                publishedAt?: string | null | undefined;
                score: number;
                source: string;
                sourceId: string;
                text: string;
                url?: string | null | undefined;
            }[];
            peer: {
                entity: {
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
                    coveringRunId?: string | null | undefined;
                    enrichment: {
                        address: {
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
                        }[];
                        classification: {
                            geoLocationExposure?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            industry?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            mainProduct?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            standardizedClassification?: {
                                category: string;
                                classificationId?: number | null | undefined;
                                code?: number | null | undefined;
                                codeText?: string | null | undefined;
                                createdAt?: string | null | undefined;
                                edition?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                level?: number | null | undefined;
                                name: string;
                                registry: string;
                                updatedAt?: string | null | undefined;
                            }[] | undefined;
                            tag?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeCustomer?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeInvestor?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeModel?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeOwnership?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeRegulatory?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeRevenue?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeTechnologyUsed?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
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
                        headquartersAddressId?: number | null | undefined;
                        headquartersRemoteAsOf?: string | null | undefined;
                        publicControllingParentId?: string | null | undefined;
                        text: {
                            expanded?: string | null | undefined;
                            generatedDescription?: string | null | undefined;
                            short?: string | null | undefined;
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
                    };
                    fundraiseRound: {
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
                    }[];
                    hasMinimumProfile?: boolean | undefined;
                    profileStatus?: {
                        headline: string;
                        isAcquired?: boolean | null | undefined;
                        isClosed?: boolean | null | undefined;
                        isTerminal?: boolean | null | undefined;
                    } | undefined;
                    provider?: {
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
                        headquarters?: {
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
                        relationshipType: "fundManagerFirm" | "productService";
                        researchDetail?: {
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
                        }[] | undefined;
                        shortDescription?: string | null | undefined;
                    } | null | undefined;
                    research: {
                        acceleratorParticipation: {
                            accelerator: {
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
                            acceleratorName: string;
                            asOfDate: string;
                            batch?: string | null | undefined;
                            id: string;
                            program?: string | null | undefined;
                            publicUrl?: string | null | undefined;
                            status?: string | null | undefined;
                        }[];
                        detail: {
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
                        }[];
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
                };
                similarity: {
                    compositeScore?: number | null | undefined;
                    cosineScore?: number | null | undefined;
                    curatedAsOf?: string | null | undefined;
                    curatedRelationshipType?: string | null | undefined;
                    curatedSource?: string | null | undefined;
                    derivedFromEntityId?: string | null | undefined;
                    matchedSectionWeight?: number | null | undefined;
                    origin: "computed" | "curated" | "derived" | "precomputed" | "semantic";
                    rank: number;
                    sharedSectionCount?: number | null | undefined;
                };
            }[];
            pendingWebQuery: string[];
            personLead: boolean;
            result: {
                content: {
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
                    coveringRunId?: string | null | undefined;
                    enrichment: {
                        address: {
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
                        }[];
                        classification: {
                            geoLocationExposure?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            industry?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            mainProduct?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            standardizedClassification?: {
                                category: string;
                                classificationId?: number | null | undefined;
                                code?: number | null | undefined;
                                codeText?: string | null | undefined;
                                createdAt?: string | null | undefined;
                                edition?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                level?: number | null | undefined;
                                name: string;
                                registry: string;
                                updatedAt?: string | null | undefined;
                            }[] | undefined;
                            tag?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeCustomer?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeInvestor?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeModel?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeOwnership?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeRegulatory?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeRevenue?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeTechnologyUsed?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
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
                        headquartersAddressId?: number | null | undefined;
                        headquartersRemoteAsOf?: string | null | undefined;
                        publicControllingParentId?: string | null | undefined;
                        text: {
                            expanded?: string | null | undefined;
                            generatedDescription?: string | null | undefined;
                            short?: string | null | undefined;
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
                    };
                    fundraiseRound: {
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
                    }[];
                    hasMinimumProfile?: boolean | undefined;
                    profileStatus?: {
                        headline: string;
                        isAcquired?: boolean | null | undefined;
                        isClosed?: boolean | null | undefined;
                        isTerminal?: boolean | null | undefined;
                    } | undefined;
                    provider?: {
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
                        headquarters?: {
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
                        relationshipType: "fundManagerFirm" | "productService";
                        researchDetail?: {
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
                        }[] | undefined;
                        shortDescription?: string | null | undefined;
                    } | null | undefined;
                    research: {
                        acceleratorParticipation: {
                            accelerator: {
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
                            acceleratorName: string;
                            asOfDate: string;
                            batch?: string | null | undefined;
                            id: string;
                            program?: string | null | undefined;
                            publicUrl?: string | null | undefined;
                            status?: string | null | undefined;
                        }[];
                        detail: {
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
                        }[];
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
                }[];
                number: number;
                size: number;
                totalElements: number;
                totalPages: number;
            };
            searchRequestId?: string | null | undefined;
            subject: {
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
                coveringRunId?: string | null | undefined;
                enrichment: {
                    address: {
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
                    }[];
                    classification: {
                        geoLocationExposure?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
                        industry?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
                        mainProduct?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
                        standardizedClassification?: {
                            category: string;
                            classificationId?: number | null | undefined;
                            code?: number | null | undefined;
                            codeText?: string | null | undefined;
                            createdAt?: string | null | undefined;
                            edition?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            level?: number | null | undefined;
                            name: string;
                            registry: string;
                            updatedAt?: string | null | undefined;
                        }[] | undefined;
                        tag?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
                        typeCustomer?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
                        typeInvestor?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
                        typeModel?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
                        typeOwnership?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
                        typeRegulatory?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
                        typeRevenue?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
                        typeTechnologyUsed?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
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
                    headquartersAddressId?: number | null | undefined;
                    headquartersRemoteAsOf?: string | null | undefined;
                    publicControllingParentId?: string | null | undefined;
                    text: {
                        expanded?: string | null | undefined;
                        generatedDescription?: string | null | undefined;
                        short?: string | null | undefined;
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
                };
                fundraiseRound: {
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
                }[];
                hasMinimumProfile?: boolean | undefined;
                profileStatus?: {
                    headline: string;
                    isAcquired?: boolean | null | undefined;
                    isClosed?: boolean | null | undefined;
                    isTerminal?: boolean | null | undefined;
                } | undefined;
                provider?: {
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
                    headquarters?: {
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
                    relationshipType: "fundManagerFirm" | "productService";
                    researchDetail?: {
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
                    }[] | undefined;
                    shortDescription?: string | null | undefined;
                } | null | undefined;
                research: {
                    acceleratorParticipation: {
                        accelerator: {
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
                        acceleratorName: string;
                        asOfDate: string;
                        batch?: string | null | undefined;
                        id: string;
                        program?: string | null | undefined;
                        publicUrl?: string | null | undefined;
                        status?: string | null | undefined;
                    }[];
                    detail: {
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
                    }[];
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
            }[];
        };
        entityDetail: {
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
            comparisonAnswer?: {
                citation: {
                    entityId: string;
                    source: string;
                    sourceId: string;
                }[];
                confidence: "HIGH" | "LOW" | "MEDIUM";
                description?: string | null | undefined;
                heading?: string | null | undefined;
                paragraph: {
                    citation: {
                        entityId: string;
                        source: string;
                        sourceId: string;
                    }[];
                    text: string;
                    topic?: string | null | undefined;
                    webSource?: {
                        title: string;
                        url: string;
                    }[] | undefined;
                }[];
                relatedQuery: string[];
                shareable: boolean;
                text: string;
                title?: string | null | undefined;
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
            coveringRunId?: string | null | undefined;
            enrichment: {
                address: {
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
                }[];
                classification: {
                    geoLocationExposure?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
                    industry?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
                    mainProduct?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
                    standardizedClassification?: {
                        category: string;
                        classificationId?: number | null | undefined;
                        code?: number | null | undefined;
                        codeText?: string | null | undefined;
                        createdAt?: string | null | undefined;
                        edition?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        level?: number | null | undefined;
                        name: string;
                        registry: string;
                        updatedAt?: string | null | undefined;
                    }[] | undefined;
                    tag?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
                    typeCustomer?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
                    typeInvestor?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
                    typeModel?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
                    typeOwnership?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
                    typeRegulatory?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
                    typeRevenue?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
                    typeTechnologyUsed?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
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
                headquartersAddressId?: number | null | undefined;
                headquartersRemoteAsOf?: string | null | undefined;
                publicControllingParentId?: string | null | undefined;
                text: {
                    expanded?: string | null | undefined;
                    generatedDescription?: string | null | undefined;
                    short?: string | null | undefined;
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
            };
            featuredPublication?: {
                canonicalUrl?: string | null | undefined;
                contentId: string;
                contentType: "blogPost" | "externalSocialPost" | "newsArticle" | "repository" | "repositoryOwner" | "researchPaper" | "webPage" | "webSite";
                createdAt?: string | null | undefined;
                publishedAt?: string | null | undefined;
                relation?: "about" | "by" | null | undefined;
                screenshotUrl?: string | null | undefined;
                screenshotVariant?: {
                    contentType: string;
                    height: number;
                    path: string;
                    width: number;
                }[] | null | undefined;
                sourceDomain?: string | null | undefined;
                sourceName?: string | null | undefined;
                summary?: string | null | undefined;
                title: string;
                topic?: string | null | undefined;
                updatedAt?: string | null | undefined;
                url?: string | null | undefined;
                year?: number | null | undefined;
            }[] | undefined;
            fundraiseRound: {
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
            }[];
            hasMinimumProfile?: boolean | undefined;
            newsArticle: {
                author?: string | null | undefined;
                category?: string | null | undefined;
                createdAt?: string | null | undefined;
                excerpt?: string | null | undefined;
                externalNewsArticle?: boolean | null | undefined;
                id: number;
                newsImageThumbnail?: string | null | undefined;
                newsUrlOriginal?: string | null | undefined;
                publication?: string | null | undefined;
                publishedAt?: string | null | undefined;
                slug?: string | null | undefined;
                title: string;
                titleMention?: {
                    end: number;
                    entity?: {
                        createdAt: string;
                        entityId: string;
                        href?: string | null | undefined;
                        internal: boolean;
                        matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                        mention?: string | null | undefined;
                        slug?: string | null | undefined;
                        typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
                        updatedAt: string;
                    } | null | undefined;
                    person?: {
                        createdAt: string;
                        href?: string | null | undefined;
                        matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                        mention?: string | null | undefined;
                        personId: string;
                        slug?: string | null | undefined;
                        updatedAt: string;
                    } | null | undefined;
                    start: number;
                }[] | undefined;
                updatedAt?: string | null | undefined;
            }[];
            person: {
                articleCount?: number | null | undefined;
                association: {
                    associationId: number;
                    endDate?: string | null | undefined;
                    entityAddress: {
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
                    }[];
                    entityId: string;
                    entityIsPublic?: boolean | null | undefined;
                    entityLogo: {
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
                    entityName?: string | null | undefined;
                    entityOperatingStatus?: string | null | undefined;
                    entitySlug: string;
                    entityType?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
                    entityUrlLink: {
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
                    isCurrent?: boolean | null | undefined;
                    personAddress: {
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
                    }[];
                    personId: string;
                    personImage: {
                        isMonogram: boolean;
                        picture?: string | null | undefined;
                        pictureVariant?: {
                            contentType: string;
                            height: number;
                            path: string;
                            width: number;
                        }[] | null | undefined;
                    };
                    personName: string;
                    personSlug: string;
                    personUrlLink: {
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
                    score?: number | null | undefined;
                    startDate?: string | null | undefined;
                    titleFunction?: string | null | undefined;
                    titleId?: number | null | undefined;
                    titleLevel?: string | null | undefined;
                    titleName?: string | null | undefined;
                }[];
                blogPost?: {
                    author?: string | null | undefined;
                    createdAt: string;
                    externalId?: string | null | undefined;
                    id: string;
                    isCurrent: boolean;
                    lastFetchedAt?: string | null | undefined;
                    mentionedEntityId: string[];
                    mentionedPersonId: string[];
                    owner: {
                        entityId?: string | null | undefined;
                        personId?: string | null | undefined;
                    };
                    publishedAt?: string | null | undefined;
                    summary?: string | null | undefined;
                    summaryGeneratedAt?: string | null | undefined;
                    title?: string | null | undefined;
                    topic?: string | null | undefined;
                    type: "aventureBlog" | "employerBlog" | "linkedin" | "medium" | "other" | "personalBlog" | "substack" | "xTwitter";
                    updatedAt: string;
                    url: string;
                }[] | null | undefined;
                core: {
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
                };
                coveringRunId?: string | null | undefined;
                enrichment: {
                    address: {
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
                    }[];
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
                };
                graph?: {
                    careerContext: {
                        colleague: {
                            isCurrent?: boolean | null | undefined;
                            personId: string;
                            personImage: {
                                isMonogram: boolean;
                                picture?: string | null | undefined;
                                pictureVariant?: {
                                    contentType: string;
                                    height: number;
                                    path: string;
                                    width: number;
                                }[] | null | undefined;
                            };
                            personName: string;
                            personSlug: string;
                            titleName?: string | null | undefined;
                        }[];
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
                        entity: {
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
                        };
                        primaryAddress?: {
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
                        recentNews: {
                            author?: string | null | undefined;
                            category?: string | null | undefined;
                            createdAt?: string | null | undefined;
                            excerpt?: string | null | undefined;
                            externalNewsArticle?: boolean | null | undefined;
                            id: number;
                            newsImageThumbnail?: string | null | undefined;
                            newsUrlOriginal?: string | null | undefined;
                            publication?: string | null | undefined;
                            publishedAt?: string | null | undefined;
                            slug?: string | null | undefined;
                            title: string;
                            titleMention?: {
                                end: number;
                                entity?: {
                                    createdAt: string;
                                    entityId: string;
                                    href?: string | null | undefined;
                                    internal: boolean;
                                    matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                                    mention?: string | null | undefined;
                                    slug?: string | null | undefined;
                                    typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
                                    updatedAt: string;
                                } | null | undefined;
                                person?: {
                                    createdAt: string;
                                    href?: string | null | undefined;
                                    matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                                    mention?: string | null | undefined;
                                    personId: string;
                                    slug?: string | null | undefined;
                                    updatedAt: string;
                                } | null | undefined;
                                start: number;
                            }[] | undefined;
                            updatedAt?: string | null | undefined;
                        }[];
                        similarEntity: {
                            entity: {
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
                            };
                            keyPerson: {
                                isCurrent?: boolean | null | undefined;
                                personId: string;
                                personImage: {
                                    isMonogram: boolean;
                                    picture?: string | null | undefined;
                                    pictureVariant?: {
                                        contentType: string;
                                        height: number;
                                        path: string;
                                        width: number;
                                    }[] | null | undefined;
                                };
                                personName: string;
                                personSlug: string;
                                titleName?: string | null | undefined;
                            }[];
                        }[];
                    }[];
                    coInvestor: {
                        overlapCount: number;
                        person: {
                            isCurrent?: boolean | null | undefined;
                            personId: string;
                            personImage: {
                                isMonogram: boolean;
                                picture?: string | null | undefined;
                                pictureVariant?: {
                                    contentType: string;
                                    height: number;
                                    path: string;
                                    width: number;
                                }[] | null | undefined;
                            };
                            personName: string;
                            personSlug: string;
                            titleName?: string | null | undefined;
                        };
                        round?: string | null | undefined;
                        sharedEntity?: {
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
                        transactionId?: string | null | undefined;
                    }[];
                    computedAt?: string | null | undefined;
                } | null | undefined;
                hasMinimumProfile?: boolean | undefined;
                investment: {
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
                    round?: string | null | undefined;
                }[];
                investorActivity?: {
                    acquiredRecipientCount?: number | null | undefined;
                    attributedInvestmentCount: number;
                    averageAmountInvestedUsd?: number | null | undefined;
                    closedRecipientCount?: number | null | undefined;
                    currentPortfolioCount: number;
                    largestAmountInvestedUsd?: number | null | undefined;
                    operatingRecipientCount?: number | null | undefined;
                    portfolio?: {
                        ambiguousSectorCount: number;
                        classifiedRecipientCount: number;
                        observedAt: string;
                        outcome: string;
                        rankableRecipientCount: number;
                        recipient: {
                            content?: {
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
                                };
                            }[] | undefined;
                            empty?: boolean | undefined;
                            first?: boolean | undefined;
                            last?: boolean | undefined;
                            number?: number | undefined;
                            numberOfElements?: number | undefined;
                            pageable?: {
                                offset?: number | undefined;
                                paged?: boolean | undefined;
                                pageNumber?: number | undefined;
                                pageSize?: number | undefined;
                                sort?: {
                                    empty?: boolean | undefined;
                                    sorted?: boolean | undefined;
                                    unsorted?: boolean | undefined;
                                } | undefined;
                                unpaged?: boolean | undefined;
                            } | undefined;
                            size?: number | undefined;
                            sort?: {
                                empty?: boolean | undefined;
                                sorted?: boolean | undefined;
                                unsorted?: boolean | undefined;
                            } | undefined;
                            totalElements?: number | undefined;
                            totalPages?: number | undefined;
                        };
                        recipientCount: number;
                        sector: {
                            content?: {
                                industry: {
                                    isCurrent?: boolean | null | undefined;
                                    isPrimary?: boolean | null | undefined;
                                    name: string;
                                    registry: string;
                                } & {
                                    bucket?: string | null | undefined;
                                    classificationId?: number | null | undefined;
                                    createdAt?: string | null | undefined;
                                    id: number;
                                    isCurrent?: boolean | null | undefined;
                                    isPrimary?: boolean | null | undefined;
                                    name: string;
                                    slug?: string | null | undefined;
                                    type: string;
                                    updatedAt?: string | null | undefined;
                                };
                                recipientCount: number;
                            }[] | undefined;
                            empty?: boolean | undefined;
                            first?: boolean | undefined;
                            last?: boolean | undefined;
                            number?: number | undefined;
                            numberOfElements?: number | undefined;
                            pageable?: {
                                offset?: number | undefined;
                                paged?: boolean | undefined;
                                pageNumber?: number | undefined;
                                pageSize?: number | undefined;
                                sort?: {
                                    empty?: boolean | undefined;
                                    sorted?: boolean | undefined;
                                    unsorted?: boolean | undefined;
                                } | undefined;
                                unpaged?: boolean | undefined;
                            } | undefined;
                            size?: number | undefined;
                            sort?: {
                                empty?: boolean | undefined;
                                sorted?: boolean | undefined;
                                unsorted?: boolean | undefined;
                            } | undefined;
                            totalElements?: number | undefined;
                            totalPages?: number | undefined;
                        };
                        unknownSectorCount: number;
                    } | null | undefined;
                    portfolioCompanyCount: number;
                    publicRecipientCount?: number | null | undefined;
                    recentInvestmentCount?: number | null | undefined;
                    smallestAmountInvestedUsd?: number | null | undefined;
                    topInvestmentStage: {
                        count: number;
                        stage: string;
                    }[];
                    totalAmountInvestedUsd?: number | null | undefined;
                    totalInvestment: number;
                    totalPortfolioExit: number;
                    totalWriteOff: number;
                } | null | undefined;
                nameAlias: {
                    displayable?: boolean | null | undefined;
                    name: string;
                    type?: "formerName" | "maidenName" | "stageName" | null | undefined;
                }[];
                similar?: {
                    currentRole?: {
                        associationId: number;
                        endDate?: string | null | undefined;
                        entityAddress: {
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
                        }[];
                        entityId: string;
                        entityIsPublic?: boolean | null | undefined;
                        entityLogo: {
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
                        entityName?: string | null | undefined;
                        entityOperatingStatus?: string | null | undefined;
                        entitySlug: string;
                        entityType?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
                        entityUrlLink: {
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
                        isCurrent?: boolean | null | undefined;
                        personAddress: {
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
                        }[];
                        personId: string;
                        personImage: {
                            isMonogram: boolean;
                            picture?: string | null | undefined;
                            pictureVariant?: {
                                contentType: string;
                                height: number;
                                path: string;
                                width: number;
                            }[] | null | undefined;
                        };
                        personName: string;
                        personSlug: string;
                        personUrlLink: {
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
                        score?: number | null | undefined;
                        startDate?: string | null | undefined;
                        titleFunction?: string | null | undefined;
                        titleId?: number | null | undefined;
                        titleLevel?: string | null | undefined;
                        titleName?: string | null | undefined;
                    } | null | undefined;
                    person: {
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
                    };
                    similarity: {
                        compositeScore?: number | null | undefined;
                        cosineScore?: number | null | undefined;
                        matchedSectionWeight?: number | null | undefined;
                        origin: "live" | "precomputed";
                        rank: number;
                        sharedSectionCount?: number | null | undefined;
                    };
                }[] | null | undefined;
            }[];
            profileStatus?: {
                headline: string;
                isAcquired?: boolean | null | undefined;
                isClosed?: boolean | null | undefined;
                isTerminal?: boolean | null | undefined;
            } | undefined;
            provider?: {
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
                headquarters?: {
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
                relationshipType: "fundManagerFirm" | "productService";
                researchDetail?: {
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
                }[] | undefined;
                shortDescription?: string | null | undefined;
            } | null | undefined;
            publicUrl?: string | null | undefined;
            relationship: {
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
                sourceEntityId?: string | null | undefined;
                targetEntityId?: string | null | undefined;
                updatedAt?: string | null | undefined;
            }[];
            research: {
                acceleratorParticipation: {
                    accelerator: {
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
                    acceleratorName: string;
                    asOfDate: string;
                    batch?: string | null | undefined;
                    id: string;
                    program?: string | null | undefined;
                    publicUrl?: string | null | undefined;
                    status?: string | null | undefined;
                }[];
                detail: {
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
                }[];
                financial?: {
                    currency: string | null;
                    entityId: string;
                    functionalCurrency: string | null;
                    id: number;
                    period: string;
                    revenue: string | null;
                    year: number;
                }[] | null | undefined;
                marketMultiple?: {
                    peerGroup?: {
                        asOfDate?: string | null | undefined;
                        computedAt: string;
                        ebitdaMargin?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        evToEbit?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        evToEbitda?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        evToFreeCashFlow?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        evToGrossProfit?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        evToRevenue?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        freeCashFlowMargin?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        grossMargin?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        netMargin?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        operatingMargin?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        peerCount: number;
                        priceToEarnings?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        revenueGrowthYoy?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        selfIncluded: boolean;
                        valuedPeerCount: number;
                    } | null | undefined;
                    valuation?: {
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
                } | null | undefined;
                snippet: {
                    compliance?: {
                        characterCount: number;
                        meetsRequirements: boolean;
                        violation: string[];
                        wordCount: number;
                    } | null | undefined;
                    entityId: string;
                    id: number;
                    isCurrent?: boolean | undefined;
                    isPrimary?: boolean | undefined;
                    publicSource?: {
                        lastFetchedAt?: string | null | undefined;
                        publishedAt?: string | null | undefined;
                        recordedAt: string;
                        sourceDetail: string;
                    } | null | undefined;
                    text: string;
                    textType: string;
                    updatedAt?: string | null | undefined;
                    visible?: boolean | undefined;
                }[];
            };
            sitemap: {
                hasAcquisitions?: boolean | undefined;
                hasAnalysis: boolean;
                hasEmployees: boolean;
                hasFundraising: boolean;
                hasNews: boolean;
                productServiceSlug: string[];
            };
            uniqueId: {
                createdAt: string;
                effectiveFrom?: string | null | undefined;
                effectiveTo?: string | null | undefined;
                id: number;
                identifier: string;
                idType: string;
                listingStanding?: string | null | undefined;
                owner: {
                    entityId?: string | null | undefined;
                    personId?: string | null | undefined;
                };
                shareClass?: string | null | undefined;
                source?: string | null | undefined;
                standingAsOf?: string | null | undefined;
                updatedAt: string;
                venue?: string | null | undefined;
            }[];
        }[];
        narrowing?: {
            candidateCount: number;
            question: {
                dimension: string;
                key: string;
                option: {
                    count: number;
                    entityFilter: {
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
                    };
                    label: string;
                    level?: string | null | undefined;
                }[];
                prompt: string;
            }[];
            sampleCount: number;
        } | null | undefined;
        news: {
            content: {
                author?: string | null | undefined;
                category?: string | null | undefined;
                createdAt?: string | null | undefined;
                excerpt?: string | null | undefined;
                externalNewsArticle?: boolean | null | undefined;
                id: number;
                newsImageThumbnail?: string | null | undefined;
                newsUrlOriginal?: string | null | undefined;
                publication?: string | null | undefined;
                publishedAt?: string | null | undefined;
                slug?: string | null | undefined;
                title: string;
                titleMention?: {
                    end: number;
                    entity?: {
                        createdAt: string;
                        entityId: string;
                        href?: string | null | undefined;
                        internal: boolean;
                        matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                        mention?: string | null | undefined;
                        slug?: string | null | undefined;
                        typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
                        updatedAt: string;
                    } | null | undefined;
                    person?: {
                        createdAt: string;
                        href?: string | null | undefined;
                        matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                        mention?: string | null | undefined;
                        personId: string;
                        slug?: string | null | undefined;
                        updatedAt: string;
                    } | null | undefined;
                    start: number;
                }[] | undefined;
                updatedAt?: string | null | undefined;
            }[];
            number: number;
            size: number;
            totalElements: number;
            totalPages: number;
        };
        newsEntityMention: {
            entity: {
                createdAt: string;
                entityId: string;
                href?: string | null | undefined;
                internal: boolean;
                matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                mention?: string | null | undefined;
                slug?: string | null | undefined;
                typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
                updatedAt: string;
            }[];
            newsId: number;
        }[];
        person: {
            interpretation: {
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
            };
            investment: {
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
            }[];
            personLead: boolean;
            profile: {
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
            }[];
            result: {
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
            };
            searchRequestId?: string | null | undefined;
        };
        personDetail: {
            articleCount?: number | null | undefined;
            association: {
                associationId: number;
                endDate?: string | null | undefined;
                entityAddress: {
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
                }[];
                entityId: string;
                entityIsPublic?: boolean | null | undefined;
                entityLogo: {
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
                entityName?: string | null | undefined;
                entityOperatingStatus?: string | null | undefined;
                entitySlug: string;
                entityType?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
                entityUrlLink: {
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
                isCurrent?: boolean | null | undefined;
                personAddress: {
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
                }[];
                personId: string;
                personImage: {
                    isMonogram: boolean;
                    picture?: string | null | undefined;
                    pictureVariant?: {
                        contentType: string;
                        height: number;
                        path: string;
                        width: number;
                    }[] | null | undefined;
                };
                personName: string;
                personSlug: string;
                personUrlLink: {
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
                score?: number | null | undefined;
                startDate?: string | null | undefined;
                titleFunction?: string | null | undefined;
                titleId?: number | null | undefined;
                titleLevel?: string | null | undefined;
                titleName?: string | null | undefined;
            }[];
            blogPost?: {
                author?: string | null | undefined;
                createdAt: string;
                externalId?: string | null | undefined;
                id: string;
                isCurrent: boolean;
                lastFetchedAt?: string | null | undefined;
                mentionedEntityId: string[];
                mentionedPersonId: string[];
                owner: {
                    entityId?: string | null | undefined;
                    personId?: string | null | undefined;
                };
                publishedAt?: string | null | undefined;
                summary?: string | null | undefined;
                summaryGeneratedAt?: string | null | undefined;
                title?: string | null | undefined;
                topic?: string | null | undefined;
                type: "aventureBlog" | "employerBlog" | "linkedin" | "medium" | "other" | "personalBlog" | "substack" | "xTwitter";
                updatedAt: string;
                url: string;
            }[] | null | undefined;
            core: {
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
            };
            coveringRunId?: string | null | undefined;
            enrichment: {
                address: {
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
                }[];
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
            };
            graph?: {
                careerContext: {
                    colleague: {
                        isCurrent?: boolean | null | undefined;
                        personId: string;
                        personImage: {
                            isMonogram: boolean;
                            picture?: string | null | undefined;
                            pictureVariant?: {
                                contentType: string;
                                height: number;
                                path: string;
                                width: number;
                            }[] | null | undefined;
                        };
                        personName: string;
                        personSlug: string;
                        titleName?: string | null | undefined;
                    }[];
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
                    entity: {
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
                    };
                    primaryAddress?: {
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
                    recentNews: {
                        author?: string | null | undefined;
                        category?: string | null | undefined;
                        createdAt?: string | null | undefined;
                        excerpt?: string | null | undefined;
                        externalNewsArticle?: boolean | null | undefined;
                        id: number;
                        newsImageThumbnail?: string | null | undefined;
                        newsUrlOriginal?: string | null | undefined;
                        publication?: string | null | undefined;
                        publishedAt?: string | null | undefined;
                        slug?: string | null | undefined;
                        title: string;
                        titleMention?: {
                            end: number;
                            entity?: {
                                createdAt: string;
                                entityId: string;
                                href?: string | null | undefined;
                                internal: boolean;
                                matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                                mention?: string | null | undefined;
                                slug?: string | null | undefined;
                                typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
                                updatedAt: string;
                            } | null | undefined;
                            person?: {
                                createdAt: string;
                                href?: string | null | undefined;
                                matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                                mention?: string | null | undefined;
                                personId: string;
                                slug?: string | null | undefined;
                                updatedAt: string;
                            } | null | undefined;
                            start: number;
                        }[] | undefined;
                        updatedAt?: string | null | undefined;
                    }[];
                    similarEntity: {
                        entity: {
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
                        };
                        keyPerson: {
                            isCurrent?: boolean | null | undefined;
                            personId: string;
                            personImage: {
                                isMonogram: boolean;
                                picture?: string | null | undefined;
                                pictureVariant?: {
                                    contentType: string;
                                    height: number;
                                    path: string;
                                    width: number;
                                }[] | null | undefined;
                            };
                            personName: string;
                            personSlug: string;
                            titleName?: string | null | undefined;
                        }[];
                    }[];
                }[];
                coInvestor: {
                    overlapCount: number;
                    person: {
                        isCurrent?: boolean | null | undefined;
                        personId: string;
                        personImage: {
                            isMonogram: boolean;
                            picture?: string | null | undefined;
                            pictureVariant?: {
                                contentType: string;
                                height: number;
                                path: string;
                                width: number;
                            }[] | null | undefined;
                        };
                        personName: string;
                        personSlug: string;
                        titleName?: string | null | undefined;
                    };
                    round?: string | null | undefined;
                    sharedEntity?: {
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
                    transactionId?: string | null | undefined;
                }[];
                computedAt?: string | null | undefined;
            } | null | undefined;
            hasMinimumProfile?: boolean | undefined;
            investment: {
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
                round?: string | null | undefined;
            }[];
            investorActivity?: {
                acquiredRecipientCount?: number | null | undefined;
                attributedInvestmentCount: number;
                averageAmountInvestedUsd?: number | null | undefined;
                closedRecipientCount?: number | null | undefined;
                currentPortfolioCount: number;
                largestAmountInvestedUsd?: number | null | undefined;
                operatingRecipientCount?: number | null | undefined;
                portfolio?: {
                    ambiguousSectorCount: number;
                    classifiedRecipientCount: number;
                    observedAt: string;
                    outcome: string;
                    rankableRecipientCount: number;
                    recipient: {
                        content?: {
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
                            };
                        }[] | undefined;
                        empty?: boolean | undefined;
                        first?: boolean | undefined;
                        last?: boolean | undefined;
                        number?: number | undefined;
                        numberOfElements?: number | undefined;
                        pageable?: {
                            offset?: number | undefined;
                            paged?: boolean | undefined;
                            pageNumber?: number | undefined;
                            pageSize?: number | undefined;
                            sort?: {
                                empty?: boolean | undefined;
                                sorted?: boolean | undefined;
                                unsorted?: boolean | undefined;
                            } | undefined;
                            unpaged?: boolean | undefined;
                        } | undefined;
                        size?: number | undefined;
                        sort?: {
                            empty?: boolean | undefined;
                            sorted?: boolean | undefined;
                            unsorted?: boolean | undefined;
                        } | undefined;
                        totalElements?: number | undefined;
                        totalPages?: number | undefined;
                    };
                    recipientCount: number;
                    sector: {
                        content?: {
                            industry: {
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            };
                            recipientCount: number;
                        }[] | undefined;
                        empty?: boolean | undefined;
                        first?: boolean | undefined;
                        last?: boolean | undefined;
                        number?: number | undefined;
                        numberOfElements?: number | undefined;
                        pageable?: {
                            offset?: number | undefined;
                            paged?: boolean | undefined;
                            pageNumber?: number | undefined;
                            pageSize?: number | undefined;
                            sort?: {
                                empty?: boolean | undefined;
                                sorted?: boolean | undefined;
                                unsorted?: boolean | undefined;
                            } | undefined;
                            unpaged?: boolean | undefined;
                        } | undefined;
                        size?: number | undefined;
                        sort?: {
                            empty?: boolean | undefined;
                            sorted?: boolean | undefined;
                            unsorted?: boolean | undefined;
                        } | undefined;
                        totalElements?: number | undefined;
                        totalPages?: number | undefined;
                    };
                    unknownSectorCount: number;
                } | null | undefined;
                portfolioCompanyCount: number;
                publicRecipientCount?: number | null | undefined;
                recentInvestmentCount?: number | null | undefined;
                smallestAmountInvestedUsd?: number | null | undefined;
                topInvestmentStage: {
                    count: number;
                    stage: string;
                }[];
                totalAmountInvestedUsd?: number | null | undefined;
                totalInvestment: number;
                totalPortfolioExit: number;
                totalWriteOff: number;
            } | null | undefined;
            nameAlias: {
                displayable?: boolean | null | undefined;
                name: string;
                type?: "formerName" | "maidenName" | "stageName" | null | undefined;
            }[];
            similar?: {
                currentRole?: {
                    associationId: number;
                    endDate?: string | null | undefined;
                    entityAddress: {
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
                    }[];
                    entityId: string;
                    entityIsPublic?: boolean | null | undefined;
                    entityLogo: {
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
                    entityName?: string | null | undefined;
                    entityOperatingStatus?: string | null | undefined;
                    entitySlug: string;
                    entityType?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
                    entityUrlLink: {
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
                    isCurrent?: boolean | null | undefined;
                    personAddress: {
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
                    }[];
                    personId: string;
                    personImage: {
                        isMonogram: boolean;
                        picture?: string | null | undefined;
                        pictureVariant?: {
                            contentType: string;
                            height: number;
                            path: string;
                            width: number;
                        }[] | null | undefined;
                    };
                    personName: string;
                    personSlug: string;
                    personUrlLink: {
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
                    score?: number | null | undefined;
                    startDate?: string | null | undefined;
                    titleFunction?: string | null | undefined;
                    titleId?: number | null | undefined;
                    titleLevel?: string | null | undefined;
                    titleName?: string | null | undefined;
                } | null | undefined;
                person: {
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
                };
                similarity: {
                    compositeScore?: number | null | undefined;
                    cosineScore?: number | null | undefined;
                    matchedSectionWeight?: number | null | undefined;
                    origin: "live" | "precomputed";
                    rank: number;
                    sharedSectionCount?: number | null | undefined;
                };
            }[] | null | undefined;
        }[];
        personLead: boolean;
        provenance: {
            answerUnavailable: boolean;
            entity: {
                modeRequested: string;
                modeUsed: string;
            };
            incompleteScope?: ("entity" | "news" | "person")[] | undefined;
            narrowingUnavailable?: boolean | undefined;
            news: {
                modeRequested: string;
                modeUsed: string;
            };
            person: {
                modeRequested: string;
                modeUsed: string;
            };
            rejection: {
                detail: string;
                field?: string | null | undefined;
                scope: "entity" | "news" | "person";
            }[];
            unavailable: ("entity" | "news" | "person")[];
        };
        qualifier?: {
            key: string;
            option: {
                label: string;
                query: string;
            }[];
            prompt: string;
        } | null | undefined;
        section?: string[] | undefined;
        shareReceipt?: string | null | undefined;
    }, import("../federated/search.ts").FederatedSearchSchemaInput, z.core.$ZodTypeInternals<{
        entity: {
            answer?: {
                citation: {
                    entityId: string;
                    source: string;
                    sourceId: string;
                }[];
                confidence: "HIGH" | "LOW" | "MEDIUM";
                description?: string | null | undefined;
                heading?: string | null | undefined;
                paragraph: {
                    citation: {
                        entityId: string;
                        source: string;
                        sourceId: string;
                    }[];
                    text: string;
                    topic?: string | null | undefined;
                    webSource?: {
                        title: string;
                        url: string;
                    }[] | undefined;
                }[];
                relatedQuery: string[];
                shareable: boolean;
                text: string;
                title?: string | null | undefined;
            } | null | undefined;
            filing?: {
                enrichmentRunId?: string | null | undefined;
                entityId: string;
            }[] | null | undefined;
            hiddenNonOperatingCount?: number | null | undefined;
            interpretation: {
                confidence: "HIGH" | "LOW" | "MEDIUM";
                execution: {
                    modeRequested: string;
                    modeUsed: string;
                };
                fallbackUsed: boolean;
                filter: {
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
                    semanticQuery?: string | null | undefined;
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
                };
                intent: "comparison" | "discovery" | "peer" | "profile";
                interpretation: string;
                personAssociation?: {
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
                } | null | undefined;
                profileUnresolved?: boolean | undefined;
                sort: {
                    order: {
                        descending: boolean;
                        field: string;
                        sortKey?: string | null | undefined;
                    }[];
                    relevance?: "keyword" | "semantic" | null | undefined;
                };
                subjectEntityName: string[];
                unsupported?: string | null | undefined;
            };
            investment: {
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
            }[];
            joinedEntityId?: string[] | null | undefined;
            judgment: {
                entityId: string;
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
                probability: number;
                webUrl: string[];
            }[];
            passage: {
                entityId: string;
                label: string;
                publishedAt?: string | null | undefined;
                score: number;
                source: string;
                sourceId: string;
                text: string;
                url?: string | null | undefined;
            }[];
            peer: {
                entity: {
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
                    coveringRunId?: string | null | undefined;
                    enrichment: {
                        address: {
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
                        }[];
                        classification: {
                            geoLocationExposure?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            industry?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            mainProduct?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            standardizedClassification?: {
                                category: string;
                                classificationId?: number | null | undefined;
                                code?: number | null | undefined;
                                codeText?: string | null | undefined;
                                createdAt?: string | null | undefined;
                                edition?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                level?: number | null | undefined;
                                name: string;
                                registry: string;
                                updatedAt?: string | null | undefined;
                            }[] | undefined;
                            tag?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeCustomer?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeInvestor?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeModel?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeOwnership?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeRegulatory?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeRevenue?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeTechnologyUsed?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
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
                        headquartersAddressId?: number | null | undefined;
                        headquartersRemoteAsOf?: string | null | undefined;
                        publicControllingParentId?: string | null | undefined;
                        text: {
                            expanded?: string | null | undefined;
                            generatedDescription?: string | null | undefined;
                            short?: string | null | undefined;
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
                    };
                    fundraiseRound: {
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
                    }[];
                    hasMinimumProfile?: boolean | undefined;
                    profileStatus?: {
                        headline: string;
                        isAcquired?: boolean | null | undefined;
                        isClosed?: boolean | null | undefined;
                        isTerminal?: boolean | null | undefined;
                    } | undefined;
                    provider?: {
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
                        headquarters?: {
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
                        relationshipType: "fundManagerFirm" | "productService";
                        researchDetail?: {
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
                        }[] | undefined;
                        shortDescription?: string | null | undefined;
                    } | null | undefined;
                    research: {
                        acceleratorParticipation: {
                            accelerator: {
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
                            acceleratorName: string;
                            asOfDate: string;
                            batch?: string | null | undefined;
                            id: string;
                            program?: string | null | undefined;
                            publicUrl?: string | null | undefined;
                            status?: string | null | undefined;
                        }[];
                        detail: {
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
                        }[];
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
                };
                similarity: {
                    compositeScore?: number | null | undefined;
                    cosineScore?: number | null | undefined;
                    curatedAsOf?: string | null | undefined;
                    curatedRelationshipType?: string | null | undefined;
                    curatedSource?: string | null | undefined;
                    derivedFromEntityId?: string | null | undefined;
                    matchedSectionWeight?: number | null | undefined;
                    origin: "computed" | "curated" | "derived" | "precomputed" | "semantic";
                    rank: number;
                    sharedSectionCount?: number | null | undefined;
                };
            }[];
            pendingWebQuery: string[];
            personLead: boolean;
            result: {
                content: {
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
                    coveringRunId?: string | null | undefined;
                    enrichment: {
                        address: {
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
                        }[];
                        classification: {
                            geoLocationExposure?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            industry?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            mainProduct?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            standardizedClassification?: {
                                category: string;
                                classificationId?: number | null | undefined;
                                code?: number | null | undefined;
                                codeText?: string | null | undefined;
                                createdAt?: string | null | undefined;
                                edition?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                level?: number | null | undefined;
                                name: string;
                                registry: string;
                                updatedAt?: string | null | undefined;
                            }[] | undefined;
                            tag?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeCustomer?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeInvestor?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeModel?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeOwnership?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeRegulatory?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeRevenue?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
                            typeTechnologyUsed?: ({
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            })[] | undefined;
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
                        headquartersAddressId?: number | null | undefined;
                        headquartersRemoteAsOf?: string | null | undefined;
                        publicControllingParentId?: string | null | undefined;
                        text: {
                            expanded?: string | null | undefined;
                            generatedDescription?: string | null | undefined;
                            short?: string | null | undefined;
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
                    };
                    fundraiseRound: {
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
                    }[];
                    hasMinimumProfile?: boolean | undefined;
                    profileStatus?: {
                        headline: string;
                        isAcquired?: boolean | null | undefined;
                        isClosed?: boolean | null | undefined;
                        isTerminal?: boolean | null | undefined;
                    } | undefined;
                    provider?: {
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
                        headquarters?: {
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
                        relationshipType: "fundManagerFirm" | "productService";
                        researchDetail?: {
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
                        }[] | undefined;
                        shortDescription?: string | null | undefined;
                    } | null | undefined;
                    research: {
                        acceleratorParticipation: {
                            accelerator: {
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
                            acceleratorName: string;
                            asOfDate: string;
                            batch?: string | null | undefined;
                            id: string;
                            program?: string | null | undefined;
                            publicUrl?: string | null | undefined;
                            status?: string | null | undefined;
                        }[];
                        detail: {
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
                        }[];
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
                }[];
                number: number;
                size: number;
                totalElements: number;
                totalPages: number;
            };
            searchRequestId?: string | null | undefined;
            subject: {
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
                coveringRunId?: string | null | undefined;
                enrichment: {
                    address: {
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
                    }[];
                    classification: {
                        geoLocationExposure?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
                        industry?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
                        mainProduct?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
                        standardizedClassification?: {
                            category: string;
                            classificationId?: number | null | undefined;
                            code?: number | null | undefined;
                            codeText?: string | null | undefined;
                            createdAt?: string | null | undefined;
                            edition?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            level?: number | null | undefined;
                            name: string;
                            registry: string;
                            updatedAt?: string | null | undefined;
                        }[] | undefined;
                        tag?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
                        typeCustomer?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
                        typeInvestor?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
                        typeModel?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
                        typeOwnership?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
                        typeRegulatory?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
                        typeRevenue?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
                        typeTechnologyUsed?: ({
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            registry: string;
                        } & {
                            bucket?: string | null | undefined;
                            classificationId?: number | null | undefined;
                            createdAt?: string | null | undefined;
                            id: number;
                            isCurrent?: boolean | null | undefined;
                            isPrimary?: boolean | null | undefined;
                            name: string;
                            slug?: string | null | undefined;
                            type: string;
                            updatedAt?: string | null | undefined;
                        })[] | undefined;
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
                    headquartersAddressId?: number | null | undefined;
                    headquartersRemoteAsOf?: string | null | undefined;
                    publicControllingParentId?: string | null | undefined;
                    text: {
                        expanded?: string | null | undefined;
                        generatedDescription?: string | null | undefined;
                        short?: string | null | undefined;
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
                };
                fundraiseRound: {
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
                }[];
                hasMinimumProfile?: boolean | undefined;
                profileStatus?: {
                    headline: string;
                    isAcquired?: boolean | null | undefined;
                    isClosed?: boolean | null | undefined;
                    isTerminal?: boolean | null | undefined;
                } | undefined;
                provider?: {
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
                    headquarters?: {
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
                    relationshipType: "fundManagerFirm" | "productService";
                    researchDetail?: {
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
                    }[] | undefined;
                    shortDescription?: string | null | undefined;
                } | null | undefined;
                research: {
                    acceleratorParticipation: {
                        accelerator: {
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
                        acceleratorName: string;
                        asOfDate: string;
                        batch?: string | null | undefined;
                        id: string;
                        program?: string | null | undefined;
                        publicUrl?: string | null | undefined;
                        status?: string | null | undefined;
                    }[];
                    detail: {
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
                    }[];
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
            }[];
        };
        entityDetail: {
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
            comparisonAnswer?: {
                citation: {
                    entityId: string;
                    source: string;
                    sourceId: string;
                }[];
                confidence: "HIGH" | "LOW" | "MEDIUM";
                description?: string | null | undefined;
                heading?: string | null | undefined;
                paragraph: {
                    citation: {
                        entityId: string;
                        source: string;
                        sourceId: string;
                    }[];
                    text: string;
                    topic?: string | null | undefined;
                    webSource?: {
                        title: string;
                        url: string;
                    }[] | undefined;
                }[];
                relatedQuery: string[];
                shareable: boolean;
                text: string;
                title?: string | null | undefined;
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
            coveringRunId?: string | null | undefined;
            enrichment: {
                address: {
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
                }[];
                classification: {
                    geoLocationExposure?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
                    industry?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
                    mainProduct?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
                    standardizedClassification?: {
                        category: string;
                        classificationId?: number | null | undefined;
                        code?: number | null | undefined;
                        codeText?: string | null | undefined;
                        createdAt?: string | null | undefined;
                        edition?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        level?: number | null | undefined;
                        name: string;
                        registry: string;
                        updatedAt?: string | null | undefined;
                    }[] | undefined;
                    tag?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
                    typeCustomer?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
                    typeInvestor?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
                    typeModel?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
                    typeOwnership?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
                    typeRegulatory?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
                    typeRevenue?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
                    typeTechnologyUsed?: ({
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        registry: string;
                    } & {
                        bucket?: string | null | undefined;
                        classificationId?: number | null | undefined;
                        createdAt?: string | null | undefined;
                        id: number;
                        isCurrent?: boolean | null | undefined;
                        isPrimary?: boolean | null | undefined;
                        name: string;
                        slug?: string | null | undefined;
                        type: string;
                        updatedAt?: string | null | undefined;
                    })[] | undefined;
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
                headquartersAddressId?: number | null | undefined;
                headquartersRemoteAsOf?: string | null | undefined;
                publicControllingParentId?: string | null | undefined;
                text: {
                    expanded?: string | null | undefined;
                    generatedDescription?: string | null | undefined;
                    short?: string | null | undefined;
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
            };
            featuredPublication?: {
                canonicalUrl?: string | null | undefined;
                contentId: string;
                contentType: "blogPost" | "externalSocialPost" | "newsArticle" | "repository" | "repositoryOwner" | "researchPaper" | "webPage" | "webSite";
                createdAt?: string | null | undefined;
                publishedAt?: string | null | undefined;
                relation?: "about" | "by" | null | undefined;
                screenshotUrl?: string | null | undefined;
                screenshotVariant?: {
                    contentType: string;
                    height: number;
                    path: string;
                    width: number;
                }[] | null | undefined;
                sourceDomain?: string | null | undefined;
                sourceName?: string | null | undefined;
                summary?: string | null | undefined;
                title: string;
                topic?: string | null | undefined;
                updatedAt?: string | null | undefined;
                url?: string | null | undefined;
                year?: number | null | undefined;
            }[] | undefined;
            fundraiseRound: {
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
            }[];
            hasMinimumProfile?: boolean | undefined;
            newsArticle: {
                author?: string | null | undefined;
                category?: string | null | undefined;
                createdAt?: string | null | undefined;
                excerpt?: string | null | undefined;
                externalNewsArticle?: boolean | null | undefined;
                id: number;
                newsImageThumbnail?: string | null | undefined;
                newsUrlOriginal?: string | null | undefined;
                publication?: string | null | undefined;
                publishedAt?: string | null | undefined;
                slug?: string | null | undefined;
                title: string;
                titleMention?: {
                    end: number;
                    entity?: {
                        createdAt: string;
                        entityId: string;
                        href?: string | null | undefined;
                        internal: boolean;
                        matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                        mention?: string | null | undefined;
                        slug?: string | null | undefined;
                        typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
                        updatedAt: string;
                    } | null | undefined;
                    person?: {
                        createdAt: string;
                        href?: string | null | undefined;
                        matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                        mention?: string | null | undefined;
                        personId: string;
                        slug?: string | null | undefined;
                        updatedAt: string;
                    } | null | undefined;
                    start: number;
                }[] | undefined;
                updatedAt?: string | null | undefined;
            }[];
            person: {
                articleCount?: number | null | undefined;
                association: {
                    associationId: number;
                    endDate?: string | null | undefined;
                    entityAddress: {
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
                    }[];
                    entityId: string;
                    entityIsPublic?: boolean | null | undefined;
                    entityLogo: {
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
                    entityName?: string | null | undefined;
                    entityOperatingStatus?: string | null | undefined;
                    entitySlug: string;
                    entityType?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
                    entityUrlLink: {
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
                    isCurrent?: boolean | null | undefined;
                    personAddress: {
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
                    }[];
                    personId: string;
                    personImage: {
                        isMonogram: boolean;
                        picture?: string | null | undefined;
                        pictureVariant?: {
                            contentType: string;
                            height: number;
                            path: string;
                            width: number;
                        }[] | null | undefined;
                    };
                    personName: string;
                    personSlug: string;
                    personUrlLink: {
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
                    score?: number | null | undefined;
                    startDate?: string | null | undefined;
                    titleFunction?: string | null | undefined;
                    titleId?: number | null | undefined;
                    titleLevel?: string | null | undefined;
                    titleName?: string | null | undefined;
                }[];
                blogPost?: {
                    author?: string | null | undefined;
                    createdAt: string;
                    externalId?: string | null | undefined;
                    id: string;
                    isCurrent: boolean;
                    lastFetchedAt?: string | null | undefined;
                    mentionedEntityId: string[];
                    mentionedPersonId: string[];
                    owner: {
                        entityId?: string | null | undefined;
                        personId?: string | null | undefined;
                    };
                    publishedAt?: string | null | undefined;
                    summary?: string | null | undefined;
                    summaryGeneratedAt?: string | null | undefined;
                    title?: string | null | undefined;
                    topic?: string | null | undefined;
                    type: "aventureBlog" | "employerBlog" | "linkedin" | "medium" | "other" | "personalBlog" | "substack" | "xTwitter";
                    updatedAt: string;
                    url: string;
                }[] | null | undefined;
                core: {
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
                };
                coveringRunId?: string | null | undefined;
                enrichment: {
                    address: {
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
                    }[];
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
                };
                graph?: {
                    careerContext: {
                        colleague: {
                            isCurrent?: boolean | null | undefined;
                            personId: string;
                            personImage: {
                                isMonogram: boolean;
                                picture?: string | null | undefined;
                                pictureVariant?: {
                                    contentType: string;
                                    height: number;
                                    path: string;
                                    width: number;
                                }[] | null | undefined;
                            };
                            personName: string;
                            personSlug: string;
                            titleName?: string | null | undefined;
                        }[];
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
                        entity: {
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
                        };
                        primaryAddress?: {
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
                        recentNews: {
                            author?: string | null | undefined;
                            category?: string | null | undefined;
                            createdAt?: string | null | undefined;
                            excerpt?: string | null | undefined;
                            externalNewsArticle?: boolean | null | undefined;
                            id: number;
                            newsImageThumbnail?: string | null | undefined;
                            newsUrlOriginal?: string | null | undefined;
                            publication?: string | null | undefined;
                            publishedAt?: string | null | undefined;
                            slug?: string | null | undefined;
                            title: string;
                            titleMention?: {
                                end: number;
                                entity?: {
                                    createdAt: string;
                                    entityId: string;
                                    href?: string | null | undefined;
                                    internal: boolean;
                                    matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                                    mention?: string | null | undefined;
                                    slug?: string | null | undefined;
                                    typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
                                    updatedAt: string;
                                } | null | undefined;
                                person?: {
                                    createdAt: string;
                                    href?: string | null | undefined;
                                    matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                                    mention?: string | null | undefined;
                                    personId: string;
                                    slug?: string | null | undefined;
                                    updatedAt: string;
                                } | null | undefined;
                                start: number;
                            }[] | undefined;
                            updatedAt?: string | null | undefined;
                        }[];
                        similarEntity: {
                            entity: {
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
                            };
                            keyPerson: {
                                isCurrent?: boolean | null | undefined;
                                personId: string;
                                personImage: {
                                    isMonogram: boolean;
                                    picture?: string | null | undefined;
                                    pictureVariant?: {
                                        contentType: string;
                                        height: number;
                                        path: string;
                                        width: number;
                                    }[] | null | undefined;
                                };
                                personName: string;
                                personSlug: string;
                                titleName?: string | null | undefined;
                            }[];
                        }[];
                    }[];
                    coInvestor: {
                        overlapCount: number;
                        person: {
                            isCurrent?: boolean | null | undefined;
                            personId: string;
                            personImage: {
                                isMonogram: boolean;
                                picture?: string | null | undefined;
                                pictureVariant?: {
                                    contentType: string;
                                    height: number;
                                    path: string;
                                    width: number;
                                }[] | null | undefined;
                            };
                            personName: string;
                            personSlug: string;
                            titleName?: string | null | undefined;
                        };
                        round?: string | null | undefined;
                        sharedEntity?: {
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
                        transactionId?: string | null | undefined;
                    }[];
                    computedAt?: string | null | undefined;
                } | null | undefined;
                hasMinimumProfile?: boolean | undefined;
                investment: {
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
                    round?: string | null | undefined;
                }[];
                investorActivity?: {
                    acquiredRecipientCount?: number | null | undefined;
                    attributedInvestmentCount: number;
                    averageAmountInvestedUsd?: number | null | undefined;
                    closedRecipientCount?: number | null | undefined;
                    currentPortfolioCount: number;
                    largestAmountInvestedUsd?: number | null | undefined;
                    operatingRecipientCount?: number | null | undefined;
                    portfolio?: {
                        ambiguousSectorCount: number;
                        classifiedRecipientCount: number;
                        observedAt: string;
                        outcome: string;
                        rankableRecipientCount: number;
                        recipient: {
                            content?: {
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
                                };
                            }[] | undefined;
                            empty?: boolean | undefined;
                            first?: boolean | undefined;
                            last?: boolean | undefined;
                            number?: number | undefined;
                            numberOfElements?: number | undefined;
                            pageable?: {
                                offset?: number | undefined;
                                paged?: boolean | undefined;
                                pageNumber?: number | undefined;
                                pageSize?: number | undefined;
                                sort?: {
                                    empty?: boolean | undefined;
                                    sorted?: boolean | undefined;
                                    unsorted?: boolean | undefined;
                                } | undefined;
                                unpaged?: boolean | undefined;
                            } | undefined;
                            size?: number | undefined;
                            sort?: {
                                empty?: boolean | undefined;
                                sorted?: boolean | undefined;
                                unsorted?: boolean | undefined;
                            } | undefined;
                            totalElements?: number | undefined;
                            totalPages?: number | undefined;
                        };
                        recipientCount: number;
                        sector: {
                            content?: {
                                industry: {
                                    isCurrent?: boolean | null | undefined;
                                    isPrimary?: boolean | null | undefined;
                                    name: string;
                                    registry: string;
                                } & {
                                    bucket?: string | null | undefined;
                                    classificationId?: number | null | undefined;
                                    createdAt?: string | null | undefined;
                                    id: number;
                                    isCurrent?: boolean | null | undefined;
                                    isPrimary?: boolean | null | undefined;
                                    name: string;
                                    slug?: string | null | undefined;
                                    type: string;
                                    updatedAt?: string | null | undefined;
                                };
                                recipientCount: number;
                            }[] | undefined;
                            empty?: boolean | undefined;
                            first?: boolean | undefined;
                            last?: boolean | undefined;
                            number?: number | undefined;
                            numberOfElements?: number | undefined;
                            pageable?: {
                                offset?: number | undefined;
                                paged?: boolean | undefined;
                                pageNumber?: number | undefined;
                                pageSize?: number | undefined;
                                sort?: {
                                    empty?: boolean | undefined;
                                    sorted?: boolean | undefined;
                                    unsorted?: boolean | undefined;
                                } | undefined;
                                unpaged?: boolean | undefined;
                            } | undefined;
                            size?: number | undefined;
                            sort?: {
                                empty?: boolean | undefined;
                                sorted?: boolean | undefined;
                                unsorted?: boolean | undefined;
                            } | undefined;
                            totalElements?: number | undefined;
                            totalPages?: number | undefined;
                        };
                        unknownSectorCount: number;
                    } | null | undefined;
                    portfolioCompanyCount: number;
                    publicRecipientCount?: number | null | undefined;
                    recentInvestmentCount?: number | null | undefined;
                    smallestAmountInvestedUsd?: number | null | undefined;
                    topInvestmentStage: {
                        count: number;
                        stage: string;
                    }[];
                    totalAmountInvestedUsd?: number | null | undefined;
                    totalInvestment: number;
                    totalPortfolioExit: number;
                    totalWriteOff: number;
                } | null | undefined;
                nameAlias: {
                    displayable?: boolean | null | undefined;
                    name: string;
                    type?: "formerName" | "maidenName" | "stageName" | null | undefined;
                }[];
                similar?: {
                    currentRole?: {
                        associationId: number;
                        endDate?: string | null | undefined;
                        entityAddress: {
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
                        }[];
                        entityId: string;
                        entityIsPublic?: boolean | null | undefined;
                        entityLogo: {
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
                        entityName?: string | null | undefined;
                        entityOperatingStatus?: string | null | undefined;
                        entitySlug: string;
                        entityType?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
                        entityUrlLink: {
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
                        isCurrent?: boolean | null | undefined;
                        personAddress: {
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
                        }[];
                        personId: string;
                        personImage: {
                            isMonogram: boolean;
                            picture?: string | null | undefined;
                            pictureVariant?: {
                                contentType: string;
                                height: number;
                                path: string;
                                width: number;
                            }[] | null | undefined;
                        };
                        personName: string;
                        personSlug: string;
                        personUrlLink: {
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
                        score?: number | null | undefined;
                        startDate?: string | null | undefined;
                        titleFunction?: string | null | undefined;
                        titleId?: number | null | undefined;
                        titleLevel?: string | null | undefined;
                        titleName?: string | null | undefined;
                    } | null | undefined;
                    person: {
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
                    };
                    similarity: {
                        compositeScore?: number | null | undefined;
                        cosineScore?: number | null | undefined;
                        matchedSectionWeight?: number | null | undefined;
                        origin: "live" | "precomputed";
                        rank: number;
                        sharedSectionCount?: number | null | undefined;
                    };
                }[] | null | undefined;
            }[];
            profileStatus?: {
                headline: string;
                isAcquired?: boolean | null | undefined;
                isClosed?: boolean | null | undefined;
                isTerminal?: boolean | null | undefined;
            } | undefined;
            provider?: {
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
                headquarters?: {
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
                relationshipType: "fundManagerFirm" | "productService";
                researchDetail?: {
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
                }[] | undefined;
                shortDescription?: string | null | undefined;
            } | null | undefined;
            publicUrl?: string | null | undefined;
            relationship: {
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
                sourceEntityId?: string | null | undefined;
                targetEntityId?: string | null | undefined;
                updatedAt?: string | null | undefined;
            }[];
            research: {
                acceleratorParticipation: {
                    accelerator: {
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
                    acceleratorName: string;
                    asOfDate: string;
                    batch?: string | null | undefined;
                    id: string;
                    program?: string | null | undefined;
                    publicUrl?: string | null | undefined;
                    status?: string | null | undefined;
                }[];
                detail: {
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
                }[];
                financial?: {
                    currency: string | null;
                    entityId: string;
                    functionalCurrency: string | null;
                    id: number;
                    period: string;
                    revenue: string | null;
                    year: number;
                }[] | null | undefined;
                marketMultiple?: {
                    peerGroup?: {
                        asOfDate?: string | null | undefined;
                        computedAt: string;
                        ebitdaMargin?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        evToEbit?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        evToEbitda?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        evToFreeCashFlow?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        evToGrossProfit?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        evToRevenue?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        freeCashFlowMargin?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        grossMargin?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        netMargin?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        operatingMargin?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        peerCount: number;
                        priceToEarnings?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        revenueGrowthYoy?: {
                            max?: number | null | undefined;
                            mean?: number | null | undefined;
                            median?: number | null | undefined;
                            min?: number | null | undefined;
                            sampleCount: number;
                        } | null | undefined;
                        selfIncluded: boolean;
                        valuedPeerCount: number;
                    } | null | undefined;
                    valuation?: {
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
                } | null | undefined;
                snippet: {
                    compliance?: {
                        characterCount: number;
                        meetsRequirements: boolean;
                        violation: string[];
                        wordCount: number;
                    } | null | undefined;
                    entityId: string;
                    id: number;
                    isCurrent?: boolean | undefined;
                    isPrimary?: boolean | undefined;
                    publicSource?: {
                        lastFetchedAt?: string | null | undefined;
                        publishedAt?: string | null | undefined;
                        recordedAt: string;
                        sourceDetail: string;
                    } | null | undefined;
                    text: string;
                    textType: string;
                    updatedAt?: string | null | undefined;
                    visible?: boolean | undefined;
                }[];
            };
            sitemap: {
                hasAcquisitions?: boolean | undefined;
                hasAnalysis: boolean;
                hasEmployees: boolean;
                hasFundraising: boolean;
                hasNews: boolean;
                productServiceSlug: string[];
            };
            uniqueId: {
                createdAt: string;
                effectiveFrom?: string | null | undefined;
                effectiveTo?: string | null | undefined;
                id: number;
                identifier: string;
                idType: string;
                listingStanding?: string | null | undefined;
                owner: {
                    entityId?: string | null | undefined;
                    personId?: string | null | undefined;
                };
                shareClass?: string | null | undefined;
                source?: string | null | undefined;
                standingAsOf?: string | null | undefined;
                updatedAt: string;
                venue?: string | null | undefined;
            }[];
        }[];
        narrowing?: {
            candidateCount: number;
            question: {
                dimension: string;
                key: string;
                option: {
                    count: number;
                    entityFilter: {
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
                    };
                    label: string;
                    level?: string | null | undefined;
                }[];
                prompt: string;
            }[];
            sampleCount: number;
        } | null | undefined;
        news: {
            content: {
                author?: string | null | undefined;
                category?: string | null | undefined;
                createdAt?: string | null | undefined;
                excerpt?: string | null | undefined;
                externalNewsArticle?: boolean | null | undefined;
                id: number;
                newsImageThumbnail?: string | null | undefined;
                newsUrlOriginal?: string | null | undefined;
                publication?: string | null | undefined;
                publishedAt?: string | null | undefined;
                slug?: string | null | undefined;
                title: string;
                titleMention?: {
                    end: number;
                    entity?: {
                        createdAt: string;
                        entityId: string;
                        href?: string | null | undefined;
                        internal: boolean;
                        matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                        mention?: string | null | undefined;
                        slug?: string | null | undefined;
                        typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
                        updatedAt: string;
                    } | null | undefined;
                    person?: {
                        createdAt: string;
                        href?: string | null | undefined;
                        matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                        mention?: string | null | undefined;
                        personId: string;
                        slug?: string | null | undefined;
                        updatedAt: string;
                    } | null | undefined;
                    start: number;
                }[] | undefined;
                updatedAt?: string | null | undefined;
            }[];
            number: number;
            size: number;
            totalElements: number;
            totalPages: number;
        };
        newsEntityMention: {
            entity: {
                createdAt: string;
                entityId: string;
                href?: string | null | undefined;
                internal: boolean;
                matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                mention?: string | null | undefined;
                slug?: string | null | undefined;
                typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
                updatedAt: string;
            }[];
            newsId: number;
        }[];
        person: {
            interpretation: {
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
            };
            investment: {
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
            }[];
            personLead: boolean;
            profile: {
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
            }[];
            result: {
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
            };
            searchRequestId?: string | null | undefined;
        };
        personDetail: {
            articleCount?: number | null | undefined;
            association: {
                associationId: number;
                endDate?: string | null | undefined;
                entityAddress: {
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
                }[];
                entityId: string;
                entityIsPublic?: boolean | null | undefined;
                entityLogo: {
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
                entityName?: string | null | undefined;
                entityOperatingStatus?: string | null | undefined;
                entitySlug: string;
                entityType?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
                entityUrlLink: {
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
                isCurrent?: boolean | null | undefined;
                personAddress: {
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
                }[];
                personId: string;
                personImage: {
                    isMonogram: boolean;
                    picture?: string | null | undefined;
                    pictureVariant?: {
                        contentType: string;
                        height: number;
                        path: string;
                        width: number;
                    }[] | null | undefined;
                };
                personName: string;
                personSlug: string;
                personUrlLink: {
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
                score?: number | null | undefined;
                startDate?: string | null | undefined;
                titleFunction?: string | null | undefined;
                titleId?: number | null | undefined;
                titleLevel?: string | null | undefined;
                titleName?: string | null | undefined;
            }[];
            blogPost?: {
                author?: string | null | undefined;
                createdAt: string;
                externalId?: string | null | undefined;
                id: string;
                isCurrent: boolean;
                lastFetchedAt?: string | null | undefined;
                mentionedEntityId: string[];
                mentionedPersonId: string[];
                owner: {
                    entityId?: string | null | undefined;
                    personId?: string | null | undefined;
                };
                publishedAt?: string | null | undefined;
                summary?: string | null | undefined;
                summaryGeneratedAt?: string | null | undefined;
                title?: string | null | undefined;
                topic?: string | null | undefined;
                type: "aventureBlog" | "employerBlog" | "linkedin" | "medium" | "other" | "personalBlog" | "substack" | "xTwitter";
                updatedAt: string;
                url: string;
            }[] | null | undefined;
            core: {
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
            };
            coveringRunId?: string | null | undefined;
            enrichment: {
                address: {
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
                }[];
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
            };
            graph?: {
                careerContext: {
                    colleague: {
                        isCurrent?: boolean | null | undefined;
                        personId: string;
                        personImage: {
                            isMonogram: boolean;
                            picture?: string | null | undefined;
                            pictureVariant?: {
                                contentType: string;
                                height: number;
                                path: string;
                                width: number;
                            }[] | null | undefined;
                        };
                        personName: string;
                        personSlug: string;
                        titleName?: string | null | undefined;
                    }[];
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
                    entity: {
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
                    };
                    primaryAddress?: {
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
                    recentNews: {
                        author?: string | null | undefined;
                        category?: string | null | undefined;
                        createdAt?: string | null | undefined;
                        excerpt?: string | null | undefined;
                        externalNewsArticle?: boolean | null | undefined;
                        id: number;
                        newsImageThumbnail?: string | null | undefined;
                        newsUrlOriginal?: string | null | undefined;
                        publication?: string | null | undefined;
                        publishedAt?: string | null | undefined;
                        slug?: string | null | undefined;
                        title: string;
                        titleMention?: {
                            end: number;
                            entity?: {
                                createdAt: string;
                                entityId: string;
                                href?: string | null | undefined;
                                internal: boolean;
                                matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                                mention?: string | null | undefined;
                                slug?: string | null | undefined;
                                typeRecord?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
                                updatedAt: string;
                            } | null | undefined;
                            person?: {
                                createdAt: string;
                                href?: string | null | undefined;
                                matchStatus?: "approved" | "auto-match" | "needs-review" | "rejected" | null | undefined;
                                mention?: string | null | undefined;
                                personId: string;
                                slug?: string | null | undefined;
                                updatedAt: string;
                            } | null | undefined;
                            start: number;
                        }[] | undefined;
                        updatedAt?: string | null | undefined;
                    }[];
                    similarEntity: {
                        entity: {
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
                        };
                        keyPerson: {
                            isCurrent?: boolean | null | undefined;
                            personId: string;
                            personImage: {
                                isMonogram: boolean;
                                picture?: string | null | undefined;
                                pictureVariant?: {
                                    contentType: string;
                                    height: number;
                                    path: string;
                                    width: number;
                                }[] | null | undefined;
                            };
                            personName: string;
                            personSlug: string;
                            titleName?: string | null | undefined;
                        }[];
                    }[];
                }[];
                coInvestor: {
                    overlapCount: number;
                    person: {
                        isCurrent?: boolean | null | undefined;
                        personId: string;
                        personImage: {
                            isMonogram: boolean;
                            picture?: string | null | undefined;
                            pictureVariant?: {
                                contentType: string;
                                height: number;
                                path: string;
                                width: number;
                            }[] | null | undefined;
                        };
                        personName: string;
                        personSlug: string;
                        titleName?: string | null | undefined;
                    };
                    round?: string | null | undefined;
                    sharedEntity?: {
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
                    transactionId?: string | null | undefined;
                }[];
                computedAt?: string | null | undefined;
            } | null | undefined;
            hasMinimumProfile?: boolean | undefined;
            investment: {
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
                round?: string | null | undefined;
            }[];
            investorActivity?: {
                acquiredRecipientCount?: number | null | undefined;
                attributedInvestmentCount: number;
                averageAmountInvestedUsd?: number | null | undefined;
                closedRecipientCount?: number | null | undefined;
                currentPortfolioCount: number;
                largestAmountInvestedUsd?: number | null | undefined;
                operatingRecipientCount?: number | null | undefined;
                portfolio?: {
                    ambiguousSectorCount: number;
                    classifiedRecipientCount: number;
                    observedAt: string;
                    outcome: string;
                    rankableRecipientCount: number;
                    recipient: {
                        content?: {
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
                            };
                        }[] | undefined;
                        empty?: boolean | undefined;
                        first?: boolean | undefined;
                        last?: boolean | undefined;
                        number?: number | undefined;
                        numberOfElements?: number | undefined;
                        pageable?: {
                            offset?: number | undefined;
                            paged?: boolean | undefined;
                            pageNumber?: number | undefined;
                            pageSize?: number | undefined;
                            sort?: {
                                empty?: boolean | undefined;
                                sorted?: boolean | undefined;
                                unsorted?: boolean | undefined;
                            } | undefined;
                            unpaged?: boolean | undefined;
                        } | undefined;
                        size?: number | undefined;
                        sort?: {
                            empty?: boolean | undefined;
                            sorted?: boolean | undefined;
                            unsorted?: boolean | undefined;
                        } | undefined;
                        totalElements?: number | undefined;
                        totalPages?: number | undefined;
                    };
                    recipientCount: number;
                    sector: {
                        content?: {
                            industry: {
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                registry: string;
                            } & {
                                bucket?: string | null | undefined;
                                classificationId?: number | null | undefined;
                                createdAt?: string | null | undefined;
                                id: number;
                                isCurrent?: boolean | null | undefined;
                                isPrimary?: boolean | null | undefined;
                                name: string;
                                slug?: string | null | undefined;
                                type: string;
                                updatedAt?: string | null | undefined;
                            };
                            recipientCount: number;
                        }[] | undefined;
                        empty?: boolean | undefined;
                        first?: boolean | undefined;
                        last?: boolean | undefined;
                        number?: number | undefined;
                        numberOfElements?: number | undefined;
                        pageable?: {
                            offset?: number | undefined;
                            paged?: boolean | undefined;
                            pageNumber?: number | undefined;
                            pageSize?: number | undefined;
                            sort?: {
                                empty?: boolean | undefined;
                                sorted?: boolean | undefined;
                                unsorted?: boolean | undefined;
                            } | undefined;
                            unpaged?: boolean | undefined;
                        } | undefined;
                        size?: number | undefined;
                        sort?: {
                            empty?: boolean | undefined;
                            sorted?: boolean | undefined;
                            unsorted?: boolean | undefined;
                        } | undefined;
                        totalElements?: number | undefined;
                        totalPages?: number | undefined;
                    };
                    unknownSectorCount: number;
                } | null | undefined;
                portfolioCompanyCount: number;
                publicRecipientCount?: number | null | undefined;
                recentInvestmentCount?: number | null | undefined;
                smallestAmountInvestedUsd?: number | null | undefined;
                topInvestmentStage: {
                    count: number;
                    stage: string;
                }[];
                totalAmountInvestedUsd?: number | null | undefined;
                totalInvestment: number;
                totalPortfolioExit: number;
                totalWriteOff: number;
            } | null | undefined;
            nameAlias: {
                displayable?: boolean | null | undefined;
                name: string;
                type?: "formerName" | "maidenName" | "stageName" | null | undefined;
            }[];
            similar?: {
                currentRole?: {
                    associationId: number;
                    endDate?: string | null | undefined;
                    entityAddress: {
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
                    }[];
                    entityId: string;
                    entityIsPublic?: boolean | null | undefined;
                    entityLogo: {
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
                    entityName?: string | null | undefined;
                    entityOperatingStatus?: string | null | undefined;
                    entitySlug: string;
                    entityType?: "Business Line" | "Company" | "Fund" | "Government" | "Investment Firm" | "Nonprofit" | "Organization" | "Product" | "Service" | null | undefined;
                    entityUrlLink: {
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
                    isCurrent?: boolean | null | undefined;
                    personAddress: {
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
                    }[];
                    personId: string;
                    personImage: {
                        isMonogram: boolean;
                        picture?: string | null | undefined;
                        pictureVariant?: {
                            contentType: string;
                            height: number;
                            path: string;
                            width: number;
                        }[] | null | undefined;
                    };
                    personName: string;
                    personSlug: string;
                    personUrlLink: {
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
                    score?: number | null | undefined;
                    startDate?: string | null | undefined;
                    titleFunction?: string | null | undefined;
                    titleId?: number | null | undefined;
                    titleLevel?: string | null | undefined;
                    titleName?: string | null | undefined;
                } | null | undefined;
                person: {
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
                };
                similarity: {
                    compositeScore?: number | null | undefined;
                    cosineScore?: number | null | undefined;
                    matchedSectionWeight?: number | null | undefined;
                    origin: "live" | "precomputed";
                    rank: number;
                    sharedSectionCount?: number | null | undefined;
                };
            }[] | null | undefined;
        }[];
        personLead: boolean;
        provenance: {
            answerUnavailable: boolean;
            entity: {
                modeRequested: string;
                modeUsed: string;
            };
            incompleteScope?: ("entity" | "news" | "person")[] | undefined;
            narrowingUnavailable?: boolean | undefined;
            news: {
                modeRequested: string;
                modeUsed: string;
            };
            person: {
                modeRequested: string;
                modeUsed: string;
            };
            rejection: {
                detail: string;
                field?: string | null | undefined;
                scope: "entity" | "news" | "person";
            }[];
            unavailable: ("entity" | "news" | "person")[];
        };
        qualifier?: {
            key: string;
            option: {
                label: string;
                query: string;
            }[];
            prompt: string;
        } | null | undefined;
        section?: string[] | undefined;
        shareReceipt?: string | null | undefined;
    }, import("../federated/search.ts").FederatedSearchSchemaInput>>;
}, z.core.$strip>;
type SharedSearchDefinition = z.infer<typeof SharedSearchSchemaDefinition>;
export interface SharedSearchSchemaInput extends z.input<typeof SharedSearchSchemaDefinition> {
}
/**
 * A saved public search query and answer.
 *
 * @openapiSchema SharedSearch
 * @contractShape shared.search
 * @contractRole canonical
 */
export declare const SharedSearchSchema: z.ZodType<SharedSearchDefinition, SharedSearchSchemaInput>;
export type SharedSearch = z.infer<typeof SharedSearchSchema>;
export {};
