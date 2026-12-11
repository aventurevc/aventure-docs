import { z } from "zod/v4";
declare const PageSavedViewSchemaDefinition: z.ZodObject<{
    content: z.ZodOptional<z.ZodArray<z.ZodType<{
        change?: {
            added: {
                entityId?: string | null | undefined;
                personId?: string | null | undefined;
            }[];
            count: number;
            foundAt: string;
            previousCheckedAt: string;
            previousCount: number;
            removed: {
                entityId?: string | null | undefined;
                personId?: string | null | undefined;
            }[];
        } | null | undefined;
        createdAt: string;
        frontmatter: {
            description?: string | null | undefined;
            title: string;
        };
        id: number;
        member?: {
            entityId?: string | null | undefined;
            personId?: string | null | undefined;
        }[] | undefined;
        notifyOnChange?: boolean | undefined;
        param: {
            column: string[];
            columnWidth: number[];
            direction?: string | null | undefined;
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
            orderBy?: {
                id?: string | null | undefined;
                label?: string | null | undefined;
                value: string;
            } | null | undefined;
            page?: number | null | undefined;
            personFilter?: {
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
            size?: number | null | undefined;
        };
        updatedAt: string;
    }, import("./view.ts").SavedViewSchemaInput, z.core.$ZodTypeInternals<{
        change?: {
            added: {
                entityId?: string | null | undefined;
                personId?: string | null | undefined;
            }[];
            count: number;
            foundAt: string;
            previousCheckedAt: string;
            previousCount: number;
            removed: {
                entityId?: string | null | undefined;
                personId?: string | null | undefined;
            }[];
        } | null | undefined;
        createdAt: string;
        frontmatter: {
            description?: string | null | undefined;
            title: string;
        };
        id: number;
        member?: {
            entityId?: string | null | undefined;
            personId?: string | null | undefined;
        }[] | undefined;
        notifyOnChange?: boolean | undefined;
        param: {
            column: string[];
            columnWidth: number[];
            direction?: string | null | undefined;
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
            orderBy?: {
                id?: string | null | undefined;
                label?: string | null | undefined;
                value: string;
            } | null | undefined;
            page?: number | null | undefined;
            personFilter?: {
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
            size?: number | null | undefined;
        };
        updatedAt: string;
    }, import("./view.ts").SavedViewSchemaInput>>>>;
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
type PageSavedViewDefinition = z.infer<typeof PageSavedViewSchemaDefinition>;
export interface PageSavedViewSchemaInput extends z.input<typeof PageSavedViewSchemaDefinition> {
}
/**
 * @openapiSchema PageSavedView
 * @contractShape saved.page-view
 * @contractRole canonical
 * @ownerModule saved/page-view.ts
 */
export declare const PageSavedViewSchema: z.ZodType<PageSavedViewDefinition, PageSavedViewSchemaInput>;
export type PageSavedView = z.infer<typeof PageSavedViewSchema>;
export {};
