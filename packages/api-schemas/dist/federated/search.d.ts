import { z } from "zod/v4";
declare const FederatedSearchSchemaDefinition: z.ZodObject<{
    entity: z.ZodType<{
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
                    }[];
                    unsupportedField?: string[] | undefined;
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
                    }[];
                    unsupportedField?: string[] | undefined;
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
                origin: string;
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
                    }[];
                    unsupportedField?: string[] | undefined;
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
                }[];
                unsupportedField?: string[] | undefined;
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
    }, import("../natural/search-result.ts").NaturalSearchResultSchemaInput, z.core.$ZodTypeInternals<{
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
                    }[];
                    unsupportedField?: string[] | undefined;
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
                    }[];
                    unsupportedField?: string[] | undefined;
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
                origin: string;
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
                    }[];
                    unsupportedField?: string[] | undefined;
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
                }[];
                unsupportedField?: string[] | undefined;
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
    }, import("../natural/search-result.ts").NaturalSearchResultSchemaInput>>;
    entityDetail: z.ZodArray<z.ZodObject<{
        acquirer: z.ZodOptional<z.ZodNullable<z.ZodObject<{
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
                type: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                    alternativeDba: "alternativeDba";
                    relatedLegal: "relatedLegal";
                }>>>;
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
        }, z.core.$strip>>>;
        comparisonAnswer: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            citation: z.ZodArray<z.ZodType<{
                entityId: string;
                source: string;
                sourceId: string;
            }, import("../search/answer-citation.ts").SearchAnswerCitationSchemaInput, z.core.$ZodTypeInternals<{
                entityId: string;
                source: string;
                sourceId: string;
            }, import("../search/answer-citation.ts").SearchAnswerCitationSchemaInput>>>;
            confidence: z.ZodEnum<{
                HIGH: "HIGH";
                LOW: "LOW";
                MEDIUM: "MEDIUM";
            }>;
            description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            heading: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            paragraph: z.ZodArray<z.ZodType<{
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
            }, import("../search/answer-paragraph.ts").SearchAnswerParagraphSchemaInput, z.core.$ZodTypeInternals<{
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
            }, import("../search/answer-paragraph.ts").SearchAnswerParagraphSchemaInput>>>;
            relatedQuery: z.ZodArray<z.ZodString>;
            shareable: z.ZodBoolean;
            text: z.ZodString;
            title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>>;
        core: z.ZodObject<{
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
                type: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                    alternativeDba: "alternativeDba";
                    relatedLegal: "relatedLegal";
                }>>>;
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
        coveringRunId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        enrichment: z.ZodType<{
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
        }, import("../entity/enrichment.ts").EntityEnrichmentSchemaInput, z.core.$ZodTypeInternals<{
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
        }, import("../entity/enrichment.ts").EntityEnrichmentSchemaInput>>;
        featuredPublication: z.ZodOptional<z.ZodArray<z.ZodType<{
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
        }, import("../publication/publication.ts").PublicationSchemaInput, z.core.$ZodTypeInternals<{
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
        }, import("../publication/publication.ts").PublicationSchemaInput>>>>;
        fundraiseRound: z.ZodArray<z.ZodObject<{
            amountRaised: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            createdAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dataConfidence: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                High: "High";
                Low: "Low";
                Medium: "Medium";
                Verified: "Verified";
            }>>>;
            dateAnnounced: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dateFundingComplete: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            dateInvestorExit: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            entity: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                acquirer: z.ZodOptional<z.ZodNullable<z.ZodObject<{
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
                        type: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                            alternativeDba: "alternativeDba";
                            relatedLegal: "relatedLegal";
                        }>>>;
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
                }, z.core.$strip>>>;
                core: z.ZodObject<{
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
                        type: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                            alternativeDba: "alternativeDba";
                            relatedLegal: "relatedLegal";
                        }>>>;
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
                fundingDetail: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    applicability: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
                        NOT_APPLICABLE: "NOT_APPLICABLE";
                        RECORDED: "RECORDED";
                        UNKNOWN: "UNKNOWN";
                    }>, z.ZodString]> & {
                        enum: {
                            NOT_APPLICABLE: "NOT_APPLICABLE";
                            RECORDED: "RECORDED";
                            UNKNOWN: "UNKNOWN";
                        };
                    }>>;
                    currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    currentValuation: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        amount: z.ZodString;
                        asOfDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        basis: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                            postMoney: "postMoney";
                            preMoney: "preMoney";
                            reported: "reported";
                        }>>>;
                        currency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        postMoneyUsd: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        referenceValue: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                        source: z.ZodUnion<readonly [z.ZodEnum<{
                            fundraiseRound: "fundraiseRound";
                            researchDetail: "researchDetail";
                        }>, z.ZodString]> & {
                            enum: {
                                fundraiseRound: "fundraiseRound";
                                researchDetail: "researchDetail";
                            };
                        };
                        sourceRef: z.ZodString;
                    }, z.core.$strip>>>;
                    disclosedStage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    disclosedStageTransactionId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
                    fundingRoundCount: z.ZodInt;
                    investorCount: z.ZodInt;
                    latestValuation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    mostRecentAmount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    mostRecentDate: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
                    stage: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
                        Acquired: "Acquired";
                        "Acquired Subsidiary": "Acquired Subsidiary";
                        Angel: "Angel";
                        Bankrupt: "Bankrupt";
                        Fund: "Fund";
                        Government: "Government";
                        "Investment Firm": "Investment Firm";
                        "Late Stage Private": "Late Stage Private";
                        Nonprofit: "Nonprofit";
                        "Pre-Seed": "Pre-Seed";
                        Public: "Public";
                        Seed: "Seed";
                        "Series A": "Series A";
                        "Series B": "Series B";
                        "Series C": "Series C";
                        "Series D": "Series D";
                        "Series E": "Series E";
                        "Series F": "Series F";
                        "Series G": "Series G";
                        "Series H": "Series H";
                        "Series I": "Series I";
                        "Series J": "Series J";
                        "Series K": "Series K";
                        "Series L": "Series L";
                        "Series M": "Series M";
                        "Series N": "Series N";
                        "Series O": "Series O";
                        "Series P": "Series P";
                        "Series Q": "Series Q";
                        "Series R": "Series R";
                        "Series S": "Series S";
                        "Series T": "Series T";
                        "Series U": "Series U";
                        "Series V": "Series V";
                        "Series W": "Series W";
                        "Series X": "Series X";
                        "Series Y": "Series Y";
                        "Series Z": "Series Z";
                    }>, z.ZodString]> & {
                        enum: {
                            Acquired: "Acquired";
                            "Acquired Subsidiary": "Acquired Subsidiary";
                            Angel: "Angel";
                            Bankrupt: "Bankrupt";
                            Fund: "Fund";
                            Government: "Government";
                            "Investment Firm": "Investment Firm";
                            "Late Stage Private": "Late Stage Private";
                            Nonprofit: "Nonprofit";
                            "Pre-Seed": "Pre-Seed";
                            Public: "Public";
                            Seed: "Seed";
                            "Series A": "Series A";
                            "Series B": "Series B";
                            "Series C": "Series C";
                            "Series D": "Series D";
                            "Series E": "Series E";
                            "Series F": "Series F";
                            "Series G": "Series G";
                            "Series H": "Series H";
                            "Series I": "Series I";
                            "Series J": "Series J";
                            "Series K": "Series K";
                            "Series L": "Series L";
                            "Series M": "Series M";
                            "Series N": "Series N";
                            "Series O": "Series O";
                            "Series P": "Series P";
                            "Series Q": "Series Q";
                            "Series R": "Series R";
                            "Series S": "Series S";
                            "Series T": "Series T";
                            "Series U": "Series U";
                            "Series V": "Series V";
                            "Series W": "Series W";
                            "Series X": "Series X";
                            "Series Y": "Series Y";
                            "Series Z": "Series Z";
                        };
                    }>>;
                    totalRaised: z.ZodNumber;
                    totalRaisedAmountRoundCount: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
                    totalRaisedRoundCount: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
                    totalRaisedUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    totalRaisedUsdRoundCount: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
                    unconvertedRoundCount: z.ZodInt;
                }, z.core.$strip>>>;
            }, z.core.$strip>>>;
            financialInstrumentType: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                Bond: "Bond";
                "Common Stock": "Common Stock";
                "Convertible Note": "Convertible Note";
                Grant: "Grant";
                Loan: "Loan";
                "Other Debt": "Other Debt";
                "Other Equity": "Other Equity";
                "Preferred Stock": "Preferred Stock";
                SAFE: "SAFE";
                Token: "Token";
            }>>>;
            id: z.ZodUUID;
            investor: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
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
            }, import("../entity/fundraise-investor-join.ts").EntityFundraiseInvestorJoinSchemaInput, z.core.$ZodTypeInternals<{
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
            }, import("../entity/fundraise-investor-join.ts").EntityFundraiseInvestorJoinSchemaInput>>>>>;
            investorAttribution: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                amountInvested: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                attributionType: z.ZodUnion<readonly [z.ZodEnum<{
                    direct: "direct";
                    managedFund: "managedFund";
                }>, z.ZodString]> & {
                    enum: {
                        direct: "direct";
                        managedFund: "managedFund";
                    };
                };
                beneficialEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
                fundManagerRelationshipId: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
                joinId: z.ZodUUID;
                leadInvestor: z.ZodBoolean;
                recordedEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
                round: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    round: z.ZodUnion<readonly [z.ZodEnum<{
                        Accelerator: "Accelerator";
                        Acquisition: "Acquisition";
                        Angel: "Angel";
                        Bankruptcy: "Bankruptcy";
                        "Bankruptcy (Administration)": "Bankruptcy (Administration)";
                        "Bankruptcy (CCAA)": "Bankruptcy (CCAA)";
                        "Bankruptcy (Chapter 11)": "Bankruptcy (Chapter 11)";
                        "Bankruptcy (Chapter 15)": "Bankruptcy (Chapter 15)";
                        "Bankruptcy (Chapter 7)": "Bankruptcy (Chapter 7)";
                        "Bankruptcy (Insolvency)": "Bankruptcy (Insolvency)";
                        "Bankruptcy (Liquidation)": "Bankruptcy (Liquidation)";
                        "Bankruptcy (Receivership)": "Bankruptcy (Receivership)";
                        Bridge: "Bridge";
                        "Convertible Note": "Convertible Note";
                        "Corporate Round": "Corporate Round";
                        Debt: "Debt";
                        "Equity Crowdfunding": "Equity Crowdfunding";
                        "Fund Close": "Fund Close";
                        Grant: "Grant";
                        IPO: "IPO";
                        "Initial Coin Offering": "Initial Coin Offering";
                        "Late Stage Private": "Late Stage Private";
                        "Non-Equity Assistance": "Non-Equity Assistance";
                        "Post IPO": "Post IPO";
                        "Post IPO Debt": "Post IPO Debt";
                        "Post IPO Equity": "Post IPO Equity";
                        "Post IPO Secondary": "Post IPO Secondary";
                        "Pre-Seed": "Pre-Seed";
                        "Pre-Series A": "Pre-Series A";
                        "Pre-Series B": "Pre-Series B";
                        "Pre-Series C": "Pre-Series C";
                        "Pre-Series D": "Pre-Series D";
                        "Pre-Series E": "Pre-Series E";
                        "Private Equity": "Private Equity";
                        "Private Placement": "Private Placement";
                        "Product Crowdfunding": "Product Crowdfunding";
                        Public: "Public";
                        "Rights Issue": "Rights Issue";
                        SAFE: "SAFE";
                        "Secondary Market": "Secondary Market";
                        Seed: "Seed";
                        "Series A": "Series A";
                        "Series B": "Series B";
                        "Series C": "Series C";
                        "Series D": "Series D";
                        "Series E": "Series E";
                        "Series F": "Series F";
                        "Series G": "Series G";
                        "Series H": "Series H";
                        "Series I": "Series I";
                        "Series J": "Series J";
                        "Series K": "Series K";
                        "Series L": "Series L";
                        "Series M": "Series M";
                        "Series N": "Series N";
                        "Series O": "Series O";
                        "Series P": "Series P";
                        "Series Q": "Series Q";
                        "Series R": "Series R";
                        "Series S": "Series S";
                        "Series T": "Series T";
                        "Series U": "Series U";
                        "Series Unknown": "Series Unknown";
                        "Series V": "Series V";
                        "Series W": "Series W";
                        "Series X": "Series X";
                        "Series Y": "Series Y";
                        "Series Z": "Series Z";
                        "Take Private": "Take Private";
                        Undisclosed: "Undisclosed";
                    }>, z.ZodString]> & {
                        enum: {
                            Accelerator: "Accelerator";
                            Acquisition: "Acquisition";
                            Angel: "Angel";
                            Bankruptcy: "Bankruptcy";
                            "Bankruptcy (Administration)": "Bankruptcy (Administration)";
                            "Bankruptcy (CCAA)": "Bankruptcy (CCAA)";
                            "Bankruptcy (Chapter 11)": "Bankruptcy (Chapter 11)";
                            "Bankruptcy (Chapter 15)": "Bankruptcy (Chapter 15)";
                            "Bankruptcy (Chapter 7)": "Bankruptcy (Chapter 7)";
                            "Bankruptcy (Insolvency)": "Bankruptcy (Insolvency)";
                            "Bankruptcy (Liquidation)": "Bankruptcy (Liquidation)";
                            "Bankruptcy (Receivership)": "Bankruptcy (Receivership)";
                            Bridge: "Bridge";
                            "Convertible Note": "Convertible Note";
                            "Corporate Round": "Corporate Round";
                            Debt: "Debt";
                            "Equity Crowdfunding": "Equity Crowdfunding";
                            "Fund Close": "Fund Close";
                            Grant: "Grant";
                            IPO: "IPO";
                            "Initial Coin Offering": "Initial Coin Offering";
                            "Late Stage Private": "Late Stage Private";
                            "Non-Equity Assistance": "Non-Equity Assistance";
                            "Post IPO": "Post IPO";
                            "Post IPO Debt": "Post IPO Debt";
                            "Post IPO Equity": "Post IPO Equity";
                            "Post IPO Secondary": "Post IPO Secondary";
                            "Pre-Seed": "Pre-Seed";
                            "Pre-Series A": "Pre-Series A";
                            "Pre-Series B": "Pre-Series B";
                            "Pre-Series C": "Pre-Series C";
                            "Pre-Series D": "Pre-Series D";
                            "Pre-Series E": "Pre-Series E";
                            "Private Equity": "Private Equity";
                            "Private Placement": "Private Placement";
                            "Product Crowdfunding": "Product Crowdfunding";
                            Public: "Public";
                            "Rights Issue": "Rights Issue";
                            SAFE: "SAFE";
                            "Secondary Market": "Secondary Market";
                            Seed: "Seed";
                            "Series A": "Series A";
                            "Series B": "Series B";
                            "Series C": "Series C";
                            "Series D": "Series D";
                            "Series E": "Series E";
                            "Series F": "Series F";
                            "Series G": "Series G";
                            "Series H": "Series H";
                            "Series I": "Series I";
                            "Series J": "Series J";
                            "Series K": "Series K";
                            "Series L": "Series L";
                            "Series M": "Series M";
                            "Series N": "Series N";
                            "Series O": "Series O";
                            "Series P": "Series P";
                            "Series Q": "Series Q";
                            "Series R": "Series R";
                            "Series S": "Series S";
                            "Series T": "Series T";
                            "Series U": "Series U";
                            "Series Unknown": "Series Unknown";
                            "Series V": "Series V";
                            "Series W": "Series W";
                            "Series X": "Series X";
                            "Series Y": "Series Y";
                            "Series Z": "Series Z";
                            "Take Private": "Take Private";
                            Undisclosed: "Undisclosed";
                        };
                    };
                }, z.core.$strip>>>;
                transactionId: z.ZodUUID;
            }, z.core.$strip>>>;
            investorCount: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
            publicSource: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                lastFetchedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
                publishedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
                recordedAt: z.ZodISODateTime;
                sourceDetail: z.ZodString;
            }, z.core.$strip>>>;
            rawInvestorCount: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
            rawRoundLabel: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
                Accelerator: "Accelerator";
                Acquisition: "Acquisition";
                Angel: "Angel";
                Bankruptcy: "Bankruptcy";
                "Bankruptcy (Administration)": "Bankruptcy (Administration)";
                "Bankruptcy (CCAA)": "Bankruptcy (CCAA)";
                "Bankruptcy (Chapter 11)": "Bankruptcy (Chapter 11)";
                "Bankruptcy (Chapter 15)": "Bankruptcy (Chapter 15)";
                "Bankruptcy (Chapter 7)": "Bankruptcy (Chapter 7)";
                "Bankruptcy (Insolvency)": "Bankruptcy (Insolvency)";
                "Bankruptcy (Liquidation)": "Bankruptcy (Liquidation)";
                "Bankruptcy (Receivership)": "Bankruptcy (Receivership)";
                Bridge: "Bridge";
                "Convertible Note": "Convertible Note";
                "Corporate Round": "Corporate Round";
                Debt: "Debt";
                "Equity Crowdfunding": "Equity Crowdfunding";
                "Fund Close": "Fund Close";
                Grant: "Grant";
                IPO: "IPO";
                "Initial Coin Offering": "Initial Coin Offering";
                "Late Stage Private": "Late Stage Private";
                "Non-Equity Assistance": "Non-Equity Assistance";
                "Post IPO": "Post IPO";
                "Post IPO Debt": "Post IPO Debt";
                "Post IPO Equity": "Post IPO Equity";
                "Post IPO Secondary": "Post IPO Secondary";
                "Pre-Seed": "Pre-Seed";
                "Pre-Series A": "Pre-Series A";
                "Pre-Series B": "Pre-Series B";
                "Pre-Series C": "Pre-Series C";
                "Pre-Series D": "Pre-Series D";
                "Pre-Series E": "Pre-Series E";
                "Private Equity": "Private Equity";
                "Private Placement": "Private Placement";
                "Product Crowdfunding": "Product Crowdfunding";
                Public: "Public";
                "Rights Issue": "Rights Issue";
                SAFE: "SAFE";
                "Secondary Market": "Secondary Market";
                Seed: "Seed";
                "Series A": "Series A";
                "Series B": "Series B";
                "Series C": "Series C";
                "Series D": "Series D";
                "Series E": "Series E";
                "Series F": "Series F";
                "Series G": "Series G";
                "Series H": "Series H";
                "Series I": "Series I";
                "Series J": "Series J";
                "Series K": "Series K";
                "Series L": "Series L";
                "Series M": "Series M";
                "Series N": "Series N";
                "Series O": "Series O";
                "Series P": "Series P";
                "Series Q": "Series Q";
                "Series R": "Series R";
                "Series S": "Series S";
                "Series T": "Series T";
                "Series U": "Series U";
                "Series Unknown": "Series Unknown";
                "Series V": "Series V";
                "Series W": "Series W";
                "Series X": "Series X";
                "Series Y": "Series Y";
                "Series Z": "Series Z";
                "Take Private": "Take Private";
                Undisclosed: "Undisclosed";
            }>, z.ZodString]> & {
                enum: {
                    Accelerator: "Accelerator";
                    Acquisition: "Acquisition";
                    Angel: "Angel";
                    Bankruptcy: "Bankruptcy";
                    "Bankruptcy (Administration)": "Bankruptcy (Administration)";
                    "Bankruptcy (CCAA)": "Bankruptcy (CCAA)";
                    "Bankruptcy (Chapter 11)": "Bankruptcy (Chapter 11)";
                    "Bankruptcy (Chapter 15)": "Bankruptcy (Chapter 15)";
                    "Bankruptcy (Chapter 7)": "Bankruptcy (Chapter 7)";
                    "Bankruptcy (Insolvency)": "Bankruptcy (Insolvency)";
                    "Bankruptcy (Liquidation)": "Bankruptcy (Liquidation)";
                    "Bankruptcy (Receivership)": "Bankruptcy (Receivership)";
                    Bridge: "Bridge";
                    "Convertible Note": "Convertible Note";
                    "Corporate Round": "Corporate Round";
                    Debt: "Debt";
                    "Equity Crowdfunding": "Equity Crowdfunding";
                    "Fund Close": "Fund Close";
                    Grant: "Grant";
                    IPO: "IPO";
                    "Initial Coin Offering": "Initial Coin Offering";
                    "Late Stage Private": "Late Stage Private";
                    "Non-Equity Assistance": "Non-Equity Assistance";
                    "Post IPO": "Post IPO";
                    "Post IPO Debt": "Post IPO Debt";
                    "Post IPO Equity": "Post IPO Equity";
                    "Post IPO Secondary": "Post IPO Secondary";
                    "Pre-Seed": "Pre-Seed";
                    "Pre-Series A": "Pre-Series A";
                    "Pre-Series B": "Pre-Series B";
                    "Pre-Series C": "Pre-Series C";
                    "Pre-Series D": "Pre-Series D";
                    "Pre-Series E": "Pre-Series E";
                    "Private Equity": "Private Equity";
                    "Private Placement": "Private Placement";
                    "Product Crowdfunding": "Product Crowdfunding";
                    Public: "Public";
                    "Rights Issue": "Rights Issue";
                    SAFE: "SAFE";
                    "Secondary Market": "Secondary Market";
                    Seed: "Seed";
                    "Series A": "Series A";
                    "Series B": "Series B";
                    "Series C": "Series C";
                    "Series D": "Series D";
                    "Series E": "Series E";
                    "Series F": "Series F";
                    "Series G": "Series G";
                    "Series H": "Series H";
                    "Series I": "Series I";
                    "Series J": "Series J";
                    "Series K": "Series K";
                    "Series L": "Series L";
                    "Series M": "Series M";
                    "Series N": "Series N";
                    "Series O": "Series O";
                    "Series P": "Series P";
                    "Series Q": "Series Q";
                    "Series R": "Series R";
                    "Series S": "Series S";
                    "Series T": "Series T";
                    "Series U": "Series U";
                    "Series Unknown": "Series Unknown";
                    "Series V": "Series V";
                    "Series W": "Series W";
                    "Series X": "Series X";
                    "Series Y": "Series Y";
                    "Series Z": "Series Z";
                    "Take Private": "Take Private";
                    Undisclosed: "Undisclosed";
                };
            }>>;
            round: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
                Accelerator: "Accelerator";
                Acquisition: "Acquisition";
                Angel: "Angel";
                Bankruptcy: "Bankruptcy";
                "Bankruptcy (Administration)": "Bankruptcy (Administration)";
                "Bankruptcy (CCAA)": "Bankruptcy (CCAA)";
                "Bankruptcy (Chapter 11)": "Bankruptcy (Chapter 11)";
                "Bankruptcy (Chapter 15)": "Bankruptcy (Chapter 15)";
                "Bankruptcy (Chapter 7)": "Bankruptcy (Chapter 7)";
                "Bankruptcy (Insolvency)": "Bankruptcy (Insolvency)";
                "Bankruptcy (Liquidation)": "Bankruptcy (Liquidation)";
                "Bankruptcy (Receivership)": "Bankruptcy (Receivership)";
                Bridge: "Bridge";
                "Convertible Note": "Convertible Note";
                "Corporate Round": "Corporate Round";
                Debt: "Debt";
                "Equity Crowdfunding": "Equity Crowdfunding";
                "Fund Close": "Fund Close";
                Grant: "Grant";
                IPO: "IPO";
                "Initial Coin Offering": "Initial Coin Offering";
                "Late Stage Private": "Late Stage Private";
                "Non-Equity Assistance": "Non-Equity Assistance";
                "Post IPO": "Post IPO";
                "Post IPO Debt": "Post IPO Debt";
                "Post IPO Equity": "Post IPO Equity";
                "Post IPO Secondary": "Post IPO Secondary";
                "Pre-Seed": "Pre-Seed";
                "Pre-Series A": "Pre-Series A";
                "Pre-Series B": "Pre-Series B";
                "Pre-Series C": "Pre-Series C";
                "Pre-Series D": "Pre-Series D";
                "Pre-Series E": "Pre-Series E";
                "Private Equity": "Private Equity";
                "Private Placement": "Private Placement";
                "Product Crowdfunding": "Product Crowdfunding";
                Public: "Public";
                "Rights Issue": "Rights Issue";
                SAFE: "SAFE";
                "Secondary Market": "Secondary Market";
                Seed: "Seed";
                "Series A": "Series A";
                "Series B": "Series B";
                "Series C": "Series C";
                "Series D": "Series D";
                "Series E": "Series E";
                "Series F": "Series F";
                "Series G": "Series G";
                "Series H": "Series H";
                "Series I": "Series I";
                "Series J": "Series J";
                "Series K": "Series K";
                "Series L": "Series L";
                "Series M": "Series M";
                "Series N": "Series N";
                "Series O": "Series O";
                "Series P": "Series P";
                "Series Q": "Series Q";
                "Series R": "Series R";
                "Series S": "Series S";
                "Series T": "Series T";
                "Series U": "Series U";
                "Series Unknown": "Series Unknown";
                "Series V": "Series V";
                "Series W": "Series W";
                "Series X": "Series X";
                "Series Y": "Series Y";
                "Series Z": "Series Z";
                "Take Private": "Take Private";
                Undisclosed: "Undisclosed";
            }>, z.ZodString]> & {
                enum: {
                    Accelerator: "Accelerator";
                    Acquisition: "Acquisition";
                    Angel: "Angel";
                    Bankruptcy: "Bankruptcy";
                    "Bankruptcy (Administration)": "Bankruptcy (Administration)";
                    "Bankruptcy (CCAA)": "Bankruptcy (CCAA)";
                    "Bankruptcy (Chapter 11)": "Bankruptcy (Chapter 11)";
                    "Bankruptcy (Chapter 15)": "Bankruptcy (Chapter 15)";
                    "Bankruptcy (Chapter 7)": "Bankruptcy (Chapter 7)";
                    "Bankruptcy (Insolvency)": "Bankruptcy (Insolvency)";
                    "Bankruptcy (Liquidation)": "Bankruptcy (Liquidation)";
                    "Bankruptcy (Receivership)": "Bankruptcy (Receivership)";
                    Bridge: "Bridge";
                    "Convertible Note": "Convertible Note";
                    "Corporate Round": "Corporate Round";
                    Debt: "Debt";
                    "Equity Crowdfunding": "Equity Crowdfunding";
                    "Fund Close": "Fund Close";
                    Grant: "Grant";
                    IPO: "IPO";
                    "Initial Coin Offering": "Initial Coin Offering";
                    "Late Stage Private": "Late Stage Private";
                    "Non-Equity Assistance": "Non-Equity Assistance";
                    "Post IPO": "Post IPO";
                    "Post IPO Debt": "Post IPO Debt";
                    "Post IPO Equity": "Post IPO Equity";
                    "Post IPO Secondary": "Post IPO Secondary";
                    "Pre-Seed": "Pre-Seed";
                    "Pre-Series A": "Pre-Series A";
                    "Pre-Series B": "Pre-Series B";
                    "Pre-Series C": "Pre-Series C";
                    "Pre-Series D": "Pre-Series D";
                    "Pre-Series E": "Pre-Series E";
                    "Private Equity": "Private Equity";
                    "Private Placement": "Private Placement";
                    "Product Crowdfunding": "Product Crowdfunding";
                    Public: "Public";
                    "Rights Issue": "Rights Issue";
                    SAFE: "SAFE";
                    "Secondary Market": "Secondary Market";
                    Seed: "Seed";
                    "Series A": "Series A";
                    "Series B": "Series B";
                    "Series C": "Series C";
                    "Series D": "Series D";
                    "Series E": "Series E";
                    "Series F": "Series F";
                    "Series G": "Series G";
                    "Series H": "Series H";
                    "Series I": "Series I";
                    "Series J": "Series J";
                    "Series K": "Series K";
                    "Series L": "Series L";
                    "Series M": "Series M";
                    "Series N": "Series N";
                    "Series O": "Series O";
                    "Series P": "Series P";
                    "Series Q": "Series Q";
                    "Series R": "Series R";
                    "Series S": "Series S";
                    "Series T": "Series T";
                    "Series U": "Series U";
                    "Series Unknown": "Series Unknown";
                    "Series V": "Series V";
                    "Series W": "Series W";
                    "Series X": "Series X";
                    "Series Y": "Series Y";
                    "Series Z": "Series Z";
                    "Take Private": "Take Private";
                    Undisclosed: "Undisclosed";
                };
            }>>;
            roundType: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
                Accelerator: "Accelerator";
                Acquisition: "Acquisition";
                Angel: "Angel";
                Bankruptcy: "Bankruptcy";
                "Bankruptcy (Administration)": "Bankruptcy (Administration)";
                "Bankruptcy (CCAA)": "Bankruptcy (CCAA)";
                "Bankruptcy (Chapter 11)": "Bankruptcy (Chapter 11)";
                "Bankruptcy (Chapter 15)": "Bankruptcy (Chapter 15)";
                "Bankruptcy (Chapter 7)": "Bankruptcy (Chapter 7)";
                "Bankruptcy (Insolvency)": "Bankruptcy (Insolvency)";
                "Bankruptcy (Liquidation)": "Bankruptcy (Liquidation)";
                "Bankruptcy (Receivership)": "Bankruptcy (Receivership)";
                Bridge: "Bridge";
                "Convertible Note": "Convertible Note";
                "Corporate Round": "Corporate Round";
                Debt: "Debt";
                "Equity Crowdfunding": "Equity Crowdfunding";
                "Fund Close": "Fund Close";
                Grant: "Grant";
                IPO: "IPO";
                "Initial Coin Offering": "Initial Coin Offering";
                "Late Stage Private": "Late Stage Private";
                "Non-Equity Assistance": "Non-Equity Assistance";
                "Post IPO": "Post IPO";
                "Post IPO Debt": "Post IPO Debt";
                "Post IPO Equity": "Post IPO Equity";
                "Post IPO Secondary": "Post IPO Secondary";
                "Pre-Seed": "Pre-Seed";
                "Pre-Series A": "Pre-Series A";
                "Pre-Series B": "Pre-Series B";
                "Pre-Series C": "Pre-Series C";
                "Pre-Series D": "Pre-Series D";
                "Pre-Series E": "Pre-Series E";
                "Private Equity": "Private Equity";
                "Private Placement": "Private Placement";
                "Product Crowdfunding": "Product Crowdfunding";
                Public: "Public";
                "Rights Issue": "Rights Issue";
                SAFE: "SAFE";
                "Secondary Market": "Secondary Market";
                Seed: "Seed";
                "Series A": "Series A";
                "Series B": "Series B";
                "Series C": "Series C";
                "Series D": "Series D";
                "Series E": "Series E";
                "Series F": "Series F";
                "Series G": "Series G";
                "Series H": "Series H";
                "Series I": "Series I";
                "Series J": "Series J";
                "Series K": "Series K";
                "Series L": "Series L";
                "Series M": "Series M";
                "Series N": "Series N";
                "Series O": "Series O";
                "Series P": "Series P";
                "Series Q": "Series Q";
                "Series R": "Series R";
                "Series S": "Series S";
                "Series T": "Series T";
                "Series U": "Series U";
                "Series Unknown": "Series Unknown";
                "Series V": "Series V";
                "Series W": "Series W";
                "Series X": "Series X";
                "Series Y": "Series Y";
                "Series Z": "Series Z";
                "Take Private": "Take Private";
                Undisclosed: "Undisclosed";
            }>, z.ZodString]> & {
                enum: {
                    Accelerator: "Accelerator";
                    Acquisition: "Acquisition";
                    Angel: "Angel";
                    Bankruptcy: "Bankruptcy";
                    "Bankruptcy (Administration)": "Bankruptcy (Administration)";
                    "Bankruptcy (CCAA)": "Bankruptcy (CCAA)";
                    "Bankruptcy (Chapter 11)": "Bankruptcy (Chapter 11)";
                    "Bankruptcy (Chapter 15)": "Bankruptcy (Chapter 15)";
                    "Bankruptcy (Chapter 7)": "Bankruptcy (Chapter 7)";
                    "Bankruptcy (Insolvency)": "Bankruptcy (Insolvency)";
                    "Bankruptcy (Liquidation)": "Bankruptcy (Liquidation)";
                    "Bankruptcy (Receivership)": "Bankruptcy (Receivership)";
                    Bridge: "Bridge";
                    "Convertible Note": "Convertible Note";
                    "Corporate Round": "Corporate Round";
                    Debt: "Debt";
                    "Equity Crowdfunding": "Equity Crowdfunding";
                    "Fund Close": "Fund Close";
                    Grant: "Grant";
                    IPO: "IPO";
                    "Initial Coin Offering": "Initial Coin Offering";
                    "Late Stage Private": "Late Stage Private";
                    "Non-Equity Assistance": "Non-Equity Assistance";
                    "Post IPO": "Post IPO";
                    "Post IPO Debt": "Post IPO Debt";
                    "Post IPO Equity": "Post IPO Equity";
                    "Post IPO Secondary": "Post IPO Secondary";
                    "Pre-Seed": "Pre-Seed";
                    "Pre-Series A": "Pre-Series A";
                    "Pre-Series B": "Pre-Series B";
                    "Pre-Series C": "Pre-Series C";
                    "Pre-Series D": "Pre-Series D";
                    "Pre-Series E": "Pre-Series E";
                    "Private Equity": "Private Equity";
                    "Private Placement": "Private Placement";
                    "Product Crowdfunding": "Product Crowdfunding";
                    Public: "Public";
                    "Rights Issue": "Rights Issue";
                    SAFE: "SAFE";
                    "Secondary Market": "Secondary Market";
                    Seed: "Seed";
                    "Series A": "Series A";
                    "Series B": "Series B";
                    "Series C": "Series C";
                    "Series D": "Series D";
                    "Series E": "Series E";
                    "Series F": "Series F";
                    "Series G": "Series G";
                    "Series H": "Series H";
                    "Series I": "Series I";
                    "Series J": "Series J";
                    "Series K": "Series K";
                    "Series L": "Series L";
                    "Series M": "Series M";
                    "Series N": "Series N";
                    "Series O": "Series O";
                    "Series P": "Series P";
                    "Series Q": "Series Q";
                    "Series R": "Series R";
                    "Series S": "Series S";
                    "Series T": "Series T";
                    "Series U": "Series U";
                    "Series Unknown": "Series Unknown";
                    "Series V": "Series V";
                    "Series W": "Series W";
                    "Series X": "Series X";
                    "Series Y": "Series Y";
                    "Series Z": "Series Z";
                    "Take Private": "Take Private";
                    Undisclosed: "Undisclosed";
                };
            }>>;
            sourceAttribution: z.ZodArray<z.ZodObject<{
                amountInvested: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                attributionType: z.ZodUnion<readonly [z.ZodEnum<{
                    direct: "direct";
                    managedFund: "managedFund";
                }>, z.ZodString]> & {
                    enum: {
                        direct: "direct";
                        managedFund: "managedFund";
                    };
                };
                beneficialEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
                fundManagerRelationshipId: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
                joinId: z.ZodUUID;
                leadInvestor: z.ZodBoolean;
                recordedEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
                round: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    round: z.ZodUnion<readonly [z.ZodEnum<{
                        Accelerator: "Accelerator";
                        Acquisition: "Acquisition";
                        Angel: "Angel";
                        Bankruptcy: "Bankruptcy";
                        "Bankruptcy (Administration)": "Bankruptcy (Administration)";
                        "Bankruptcy (CCAA)": "Bankruptcy (CCAA)";
                        "Bankruptcy (Chapter 11)": "Bankruptcy (Chapter 11)";
                        "Bankruptcy (Chapter 15)": "Bankruptcy (Chapter 15)";
                        "Bankruptcy (Chapter 7)": "Bankruptcy (Chapter 7)";
                        "Bankruptcy (Insolvency)": "Bankruptcy (Insolvency)";
                        "Bankruptcy (Liquidation)": "Bankruptcy (Liquidation)";
                        "Bankruptcy (Receivership)": "Bankruptcy (Receivership)";
                        Bridge: "Bridge";
                        "Convertible Note": "Convertible Note";
                        "Corporate Round": "Corporate Round";
                        Debt: "Debt";
                        "Equity Crowdfunding": "Equity Crowdfunding";
                        "Fund Close": "Fund Close";
                        Grant: "Grant";
                        IPO: "IPO";
                        "Initial Coin Offering": "Initial Coin Offering";
                        "Late Stage Private": "Late Stage Private";
                        "Non-Equity Assistance": "Non-Equity Assistance";
                        "Post IPO": "Post IPO";
                        "Post IPO Debt": "Post IPO Debt";
                        "Post IPO Equity": "Post IPO Equity";
                        "Post IPO Secondary": "Post IPO Secondary";
                        "Pre-Seed": "Pre-Seed";
                        "Pre-Series A": "Pre-Series A";
                        "Pre-Series B": "Pre-Series B";
                        "Pre-Series C": "Pre-Series C";
                        "Pre-Series D": "Pre-Series D";
                        "Pre-Series E": "Pre-Series E";
                        "Private Equity": "Private Equity";
                        "Private Placement": "Private Placement";
                        "Product Crowdfunding": "Product Crowdfunding";
                        Public: "Public";
                        "Rights Issue": "Rights Issue";
                        SAFE: "SAFE";
                        "Secondary Market": "Secondary Market";
                        Seed: "Seed";
                        "Series A": "Series A";
                        "Series B": "Series B";
                        "Series C": "Series C";
                        "Series D": "Series D";
                        "Series E": "Series E";
                        "Series F": "Series F";
                        "Series G": "Series G";
                        "Series H": "Series H";
                        "Series I": "Series I";
                        "Series J": "Series J";
                        "Series K": "Series K";
                        "Series L": "Series L";
                        "Series M": "Series M";
                        "Series N": "Series N";
                        "Series O": "Series O";
                        "Series P": "Series P";
                        "Series Q": "Series Q";
                        "Series R": "Series R";
                        "Series S": "Series S";
                        "Series T": "Series T";
                        "Series U": "Series U";
                        "Series Unknown": "Series Unknown";
                        "Series V": "Series V";
                        "Series W": "Series W";
                        "Series X": "Series X";
                        "Series Y": "Series Y";
                        "Series Z": "Series Z";
                        "Take Private": "Take Private";
                        Undisclosed: "Undisclosed";
                    }>, z.ZodString]> & {
                        enum: {
                            Accelerator: "Accelerator";
                            Acquisition: "Acquisition";
                            Angel: "Angel";
                            Bankruptcy: "Bankruptcy";
                            "Bankruptcy (Administration)": "Bankruptcy (Administration)";
                            "Bankruptcy (CCAA)": "Bankruptcy (CCAA)";
                            "Bankruptcy (Chapter 11)": "Bankruptcy (Chapter 11)";
                            "Bankruptcy (Chapter 15)": "Bankruptcy (Chapter 15)";
                            "Bankruptcy (Chapter 7)": "Bankruptcy (Chapter 7)";
                            "Bankruptcy (Insolvency)": "Bankruptcy (Insolvency)";
                            "Bankruptcy (Liquidation)": "Bankruptcy (Liquidation)";
                            "Bankruptcy (Receivership)": "Bankruptcy (Receivership)";
                            Bridge: "Bridge";
                            "Convertible Note": "Convertible Note";
                            "Corporate Round": "Corporate Round";
                            Debt: "Debt";
                            "Equity Crowdfunding": "Equity Crowdfunding";
                            "Fund Close": "Fund Close";
                            Grant: "Grant";
                            IPO: "IPO";
                            "Initial Coin Offering": "Initial Coin Offering";
                            "Late Stage Private": "Late Stage Private";
                            "Non-Equity Assistance": "Non-Equity Assistance";
                            "Post IPO": "Post IPO";
                            "Post IPO Debt": "Post IPO Debt";
                            "Post IPO Equity": "Post IPO Equity";
                            "Post IPO Secondary": "Post IPO Secondary";
                            "Pre-Seed": "Pre-Seed";
                            "Pre-Series A": "Pre-Series A";
                            "Pre-Series B": "Pre-Series B";
                            "Pre-Series C": "Pre-Series C";
                            "Pre-Series D": "Pre-Series D";
                            "Pre-Series E": "Pre-Series E";
                            "Private Equity": "Private Equity";
                            "Private Placement": "Private Placement";
                            "Product Crowdfunding": "Product Crowdfunding";
                            Public: "Public";
                            "Rights Issue": "Rights Issue";
                            SAFE: "SAFE";
                            "Secondary Market": "Secondary Market";
                            Seed: "Seed";
                            "Series A": "Series A";
                            "Series B": "Series B";
                            "Series C": "Series C";
                            "Series D": "Series D";
                            "Series E": "Series E";
                            "Series F": "Series F";
                            "Series G": "Series G";
                            "Series H": "Series H";
                            "Series I": "Series I";
                            "Series J": "Series J";
                            "Series K": "Series K";
                            "Series L": "Series L";
                            "Series M": "Series M";
                            "Series N": "Series N";
                            "Series O": "Series O";
                            "Series P": "Series P";
                            "Series Q": "Series Q";
                            "Series R": "Series R";
                            "Series S": "Series S";
                            "Series T": "Series T";
                            "Series U": "Series U";
                            "Series Unknown": "Series Unknown";
                            "Series V": "Series V";
                            "Series W": "Series W";
                            "Series X": "Series X";
                            "Series Y": "Series Y";
                            "Series Z": "Series Z";
                            "Take Private": "Take Private";
                            Undisclosed: "Undisclosed";
                        };
                    };
                }, z.core.$strip>>>;
                transactionId: z.ZodUUID;
            }, z.core.$strip>>;
            unsupportedField: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodEnum<{
                amountRaised: "amountRaised";
                currency: "currency";
                dateAnnounced: "dateAnnounced";
                dateFundingComplete: "dateFundingComplete";
                dateInvestorExit: "dateInvestorExit";
                financialInstrumentType: "financialInstrumentType";
                investorCount: "investorCount";
                round: "round";
                roundType: "roundType";
                status: "status";
                valuationPostMoney: "valuationPostMoney";
                valuationPreMoney: "valuationPreMoney";
            }>, z.ZodString]> & {
                enum: {
                    amountRaised: "amountRaised";
                    currency: "currency";
                    dateAnnounced: "dateAnnounced";
                    dateFundingComplete: "dateFundingComplete";
                    dateInvestorExit: "dateInvestorExit";
                    financialInstrumentType: "financialInstrumentType";
                    investorCount: "investorCount";
                    round: "round";
                    roundType: "roundType";
                    status: "status";
                    valuationPostMoney: "valuationPostMoney";
                    valuationPreMoney: "valuationPreMoney";
                };
            }>>;
            updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            valuationPostMoney: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            valuationPreMoney: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>>;
        hasMinimumProfile: z.ZodOptional<z.ZodBoolean>;
        newsArticle: z.ZodArray<z.ZodObject<{
            author: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            category: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            createdAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            excerpt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            externalNewsArticle: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            id: z.ZodInt;
            newsImageThumbnail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            newsUrlOriginal: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            publication: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            publishedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
            slug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            title: z.ZodString;
            titleMention: z.ZodOptional<z.ZodArray<z.ZodType<{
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
            }, import("../news/title-mention.ts").NewsTitleMentionSchemaInput, z.core.$ZodTypeInternals<{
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
            }, import("../news/title-mention.ts").NewsTitleMentionSchemaInput>>>>;
            updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        }, z.core.$strip>>;
        person: z.ZodArray<z.ZodType<{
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
                    type?: string | null | undefined;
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
                type?: string | null | undefined;
            }[];
            publicUrl?: string | null | undefined;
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
                        type?: string | null | undefined;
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
                    origin: string;
                    rank: number;
                    sharedSectionCount?: number | null | undefined;
                };
            }[] | null | undefined;
        }, import("../person/detail.ts").PersonDetailSchemaInput, z.core.$ZodTypeInternals<{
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
                    type?: string | null | undefined;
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
                type?: string | null | undefined;
            }[];
            publicUrl?: string | null | undefined;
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
                        type?: string | null | undefined;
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
                    origin: string;
                    rank: number;
                    sharedSectionCount?: number | null | undefined;
                };
            }[] | null | undefined;
        }, import("../person/detail.ts").PersonDetailSchemaInput>>>;
        profileStatus: z.ZodOptional<z.ZodObject<{
            headline: z.ZodUnion<readonly [z.ZodEnum<{
                Acquired: "Acquired";
                "Acquired Subsidiary": "Acquired Subsidiary";
                "Business Line": "Business Line";
                Closed: "Closed";
                "Closed (Acquihire)": "Closed (Acquihire)";
                Company: "Company";
                Fund: "Fund";
                Government: "Government";
                Inactive: "Inactive";
                "Investment Firm": "Investment Firm";
                Nonprofit: "Nonprofit";
                "Private company": "Private company";
                Product: "Product";
                Public: "Public";
                "Public company": "Public company";
                Service: "Service";
            }>, z.ZodString]> & {
                enum: {
                    Acquired: "Acquired";
                    "Acquired Subsidiary": "Acquired Subsidiary";
                    "Business Line": "Business Line";
                    Closed: "Closed";
                    "Closed (Acquihire)": "Closed (Acquihire)";
                    Company: "Company";
                    Fund: "Fund";
                    Government: "Government";
                    Inactive: "Inactive";
                    "Investment Firm": "Investment Firm";
                    Nonprofit: "Nonprofit";
                    "Private company": "Private company";
                    Product: "Product";
                    Public: "Public";
                    "Public company": "Public company";
                    Service: "Service";
                };
            };
            isAcquired: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            isClosed: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            isTerminal: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        }, z.core.$strip>>;
        provider: z.ZodOptional<z.ZodNullable<z.ZodObject<{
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
                    type: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                        alternativeDba: "alternativeDba";
                        relatedLegal: "relatedLegal";
                    }>>>;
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
            }, import("../entity/research-detail.ts").EntityResearchDetailSchemaInput, z.core.$ZodTypeInternals<{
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
            }, import("../entity/research-detail.ts").EntityResearchDetailSchemaInput>>>>;
            shortDescription: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        }, z.core.$strip>>>;
        publicUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        relationship: z.ZodArray<z.ZodType<{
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
        }, import("../entity/relationship.ts").EntityRelationshipSchemaInput, z.core.$ZodTypeInternals<{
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
        }, import("../entity/relationship.ts").EntityRelationshipSchemaInput>>>;
        relationshipTruncated: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
        research: z.ZodType<{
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
        }, import("../entity/research.ts").EntityResearchSchemaInput, z.core.$ZodTypeInternals<{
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
        }, import("../entity/research.ts").EntityResearchSchemaInput>>;
        sitemap: z.ZodObject<{
            hasAcquisitions: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
            hasAnalysis: z.ZodBoolean;
            hasEmployees: z.ZodBoolean;
            hasFundraising: z.ZodBoolean;
            hasNews: z.ZodBoolean;
            productServiceSlug: z.ZodArray<z.ZodString>;
        }, z.core.$strip>;
        sourceRefresh: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            jobKey: z.ZodUnion<readonly [z.ZodEnum<{
                "accelerator-portfolio-ingest": "accelerator-portfolio-ingest";
                "agent-suggestions-refresh": "agent-suggestions-refresh";
                "email-action-inbox": "email-action-inbox";
                "estimate-revenue-headcount": "estimate-revenue-headcount";
                "fdic-bank-ingest": "fdic-bank-ingest";
                "federal-award-ingest": "federal-award-ingest";
                "identity-ingest": "identity-ingest";
                "insurer-ingest": "insurer-ingest";
                "integrity-acquisition-repair": "integrity-acquisition-repair";
                "multiples-ingest": "multiples-ingest";
                "ncua-credit-union-ingest": "ncua-credit-union-ingest";
                "news-intake-review-replay": "news-intake-review-replay";
                "public-market-ingest": "public-market-ingest";
                "rss-upsert": "rss-upsert";
                "sec-ingest": "sec-ingest";
                "signal-crawl-sweep": "signal-crawl-sweep";
                "signal-linkedin-voi": "signal-linkedin-voi";
                "signal-priors-refresh": "signal-priors-refresh";
                "signal-secondary-sweep": "signal-secondary-sweep";
                "x-signal": "x-signal";
            }>, z.ZodString]> & {
                enum: {
                    "accelerator-portfolio-ingest": "accelerator-portfolio-ingest";
                    "agent-suggestions-refresh": "agent-suggestions-refresh";
                    "email-action-inbox": "email-action-inbox";
                    "estimate-revenue-headcount": "estimate-revenue-headcount";
                    "fdic-bank-ingest": "fdic-bank-ingest";
                    "federal-award-ingest": "federal-award-ingest";
                    "identity-ingest": "identity-ingest";
                    "insurer-ingest": "insurer-ingest";
                    "integrity-acquisition-repair": "integrity-acquisition-repair";
                    "multiples-ingest": "multiples-ingest";
                    "ncua-credit-union-ingest": "ncua-credit-union-ingest";
                    "news-intake-review-replay": "news-intake-review-replay";
                    "public-market-ingest": "public-market-ingest";
                    "rss-upsert": "rss-upsert";
                    "sec-ingest": "sec-ingest";
                    "signal-crawl-sweep": "signal-crawl-sweep";
                    "signal-linkedin-voi": "signal-linkedin-voi";
                    "signal-priors-refresh": "signal-priors-refresh";
                    "signal-secondary-sweep": "signal-secondary-sweep";
                    "x-signal": "x-signal";
                };
            };
            runId: z.ZodUUID;
            status: z.ZodUnion<readonly [z.ZodEnum<{
                cancelled: "cancelled";
                failed: "failed";
                requested: "requested";
                running: "running";
                stopped: "stopped";
                succeeded: "succeeded";
            }>, z.ZodString]> & {
                enum: {
                    cancelled: "cancelled";
                    failed: "failed";
                    requested: "requested";
                    running: "running";
                    stopped: "stopped";
                    succeeded: "succeeded";
                };
            };
        }, z.core.$strip>>>;
        uniqueId: z.ZodArray<z.ZodType<{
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
        }, import("../unique/id.ts").UniqueIdSchemaInput, z.core.$ZodTypeInternals<{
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
        }, import("../unique/id.ts").UniqueIdSchemaInput>>>;
    }, z.core.$strip>>;
    narrowing: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        candidateCount: z.ZodNumber;
        question: z.ZodArray<z.ZodType<{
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
        }, import("../search/narrowing-question.ts").SearchNarrowingQuestionSchemaInput, z.core.$ZodTypeInternals<{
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
        }, import("../search/narrowing-question.ts").SearchNarrowingQuestionSchemaInput>>>;
        sampleCount: z.ZodInt;
    }, z.core.$strip>>>;
    news: z.ZodType<{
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
    }, import("../news/page-result.ts").PageResultNewsSchemaInput, z.core.$ZodTypeInternals<{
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
    }, import("../news/page-result.ts").PageResultNewsSchemaInput>>;
    newsEntityMention: z.ZodArray<z.ZodType<{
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
    }, import("../news/entity-mention.ts").NewsEntityMentionSchemaInput, z.core.$ZodTypeInternals<{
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
    }, import("../news/entity-mention.ts").NewsEntityMentionSchemaInput>>>;
    person: z.ZodType<{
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
                    }[];
                    unsupportedField?: string[] | undefined;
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
                    type?: string | null | undefined;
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
    }, import("../person/natural-search-result.ts").PersonNaturalSearchResultSchemaInput, z.core.$ZodTypeInternals<{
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
                    }[];
                    unsupportedField?: string[] | undefined;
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
                    type?: string | null | undefined;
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
    }, import("../person/natural-search-result.ts").PersonNaturalSearchResultSchemaInput>>;
    personDetail: z.ZodArray<z.ZodType<{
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
                type?: string | null | undefined;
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
            type?: string | null | undefined;
        }[];
        publicUrl?: string | null | undefined;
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
                    type?: string | null | undefined;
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
                origin: string;
                rank: number;
                sharedSectionCount?: number | null | undefined;
            };
        }[] | null | undefined;
    }, import("../person/detail.ts").PersonDetailSchemaInput, z.core.$ZodTypeInternals<{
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
                type?: string | null | undefined;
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
            type?: string | null | undefined;
        }[];
        publicUrl?: string | null | undefined;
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
                    type?: string | null | undefined;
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
                origin: string;
                rank: number;
                sharedSectionCount?: number | null | undefined;
            };
        }[] | null | undefined;
    }, import("../person/detail.ts").PersonDetailSchemaInput>>>;
    personLead: z.ZodBoolean;
    provenance: z.ZodType<{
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
    }, import("./search-provenance.ts").FederatedSearchProvenanceSchemaInput, z.core.$ZodTypeInternals<{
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
    }, import("./search-provenance.ts").FederatedSearchProvenanceSchemaInput>>;
    qualifier: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        key: z.ZodString;
        option: z.ZodArray<z.ZodType<{
            label: string;
            query: string;
        }, import("../search/qualifier-option.ts").SearchQualifierOptionSchemaInput, z.core.$ZodTypeInternals<{
            label: string;
            query: string;
        }, import("../search/qualifier-option.ts").SearchQualifierOptionSchemaInput>>>;
        prompt: z.ZodString;
    }, z.core.$strip>>>;
    section: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodEnum<{
        company: "company";
        fund: "fund";
        investmentFirm: "investmentFirm";
        investor: "investor";
        operatingCompany: "operatingCompany";
        otherOrganization: "otherOrganization";
        person: "person";
        productService: "productService";
    }>, z.ZodString]> & {
        enum: {
            company: "company";
            fund: "fund";
            investmentFirm: "investmentFirm";
            investor: "investor";
            operatingCompany: "operatingCompany";
            otherOrganization: "otherOrganization";
            person: "person";
            productService: "productService";
        };
    }>>;
    shareReceipt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type FederatedSearchDefinition = z.infer<typeof FederatedSearchSchemaDefinition>;
export interface FederatedSearchSchemaInput extends z.input<typeof FederatedSearchSchemaDefinition> {
}
/**
 * Combined entity, person, and news search results, each from that record type's own search, with the search method used for each.
 *
 * @openapiSchema FederatedSearch
 * @contractShape federated.search
 * @contractRole canonical
 */
export declare const FederatedSearchSchema: z.ZodType<FederatedSearchDefinition, FederatedSearchSchemaInput>;
export type FederatedSearch = z.infer<typeof FederatedSearchSchema>;
export {};
