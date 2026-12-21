import { z } from "zod/v4";
declare const SavedViewSchemaDefinition: z.ZodObject<{
    change: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        added: z.ZodArray<z.ZodObject<{
            entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            personId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        }, z.core.$strip>>;
        count: z.ZodInt;
        foundAt: z.ZodISODateTime;
        previousCheckedAt: z.ZodISODateTime;
        previousCount: z.ZodInt;
        removed: z.ZodArray<z.ZodObject<{
            entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            personId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>>;
    createdAt: z.ZodISODateTime;
    frontmatter: z.ZodType<{
        description?: string | null | undefined;
        title: string;
    }, import("./resource-frontmatter.ts").SavedResourceFrontmatterSchemaInput, z.core.$ZodTypeInternals<{
        description?: string | null | undefined;
        title: string;
    }, import("./resource-frontmatter.ts").SavedResourceFrontmatterSchemaInput>>;
    id: z.ZodInt;
    member: z.ZodOptional<z.ZodArray<z.ZodObject<{
        entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        personId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    }, z.core.$strip>>>;
    notifyOnChange: z.ZodOptional<z.ZodBoolean>;
    param: z.ZodObject<{
        column: z.ZodArray<z.ZodString>;
        columnWidth: z.ZodArray<z.ZodInt>;
        direction: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        filter: z.ZodObject<{
            acceleratorBrand: z.ZodOptional<z.ZodArray<z.ZodString>>;
            acceleratorCohort: z.ZodOptional<z.ZodArray<z.ZodString>>;
            acceleratorName: z.ZodOptional<z.ZodArray<z.ZodString>>;
            acceleratorParticipation: z.ZodOptional<z.ZodArray<z.ZodType<{
                acceleratorEntityId: string;
                detail: {
                    batch: string;
                    program?: string | null | undefined;
                };
            }, import("../accelerator/participation-filter.ts").AcceleratorParticipationFilterSchemaInput, z.core.$ZodTypeInternals<{
                acceleratorEntityId: string;
                detail: {
                    batch: string;
                    program?: string | null | undefined;
                };
            }, import("../accelerator/participation-filter.ts").AcceleratorParticipationFilterSchemaInput>>>>;
            acceleratorStatus: z.ZodOptional<z.ZodArray<z.ZodString>>;
            affinity: z.ZodOptional<z.ZodArray<z.ZodString>>;
            closedLast: z.ZodOptional<z.ZodBoolean>;
            employeeCountRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                matchMode?: string | null | undefined;
                max?: number | null | undefined;
                min?: number | null | undefined;
            }, import("../employee/count-range.ts").EmployeeCountRangeSchemaInput, z.core.$ZodTypeInternals<{
                matchMode?: string | null | undefined;
                max?: number | null | undefined;
                min?: number | null | undefined;
            }, import("../employee/count-range.ts").EmployeeCountRangeSchemaInput>>>>;
            entityId: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            entityName: z.ZodOptional<z.ZodArray<z.ZodString>>;
            featured: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            fundraiseActivity: z.ZodOptional<z.ZodObject<{
                amountInvestedRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                amountRaisedRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                dateAnnouncedRange: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    max: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
                    min: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
                }, z.core.$strip>>>;
                dateFundingCompleteRange: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    max: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
                    min: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
                }, z.core.$strip>>>;
                investedAmountRaisedRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                investedCompanyName: z.ZodOptional<z.ZodArray<z.ZodString>>;
                investedCountry: z.ZodOptional<z.ZodArray<z.ZodString>>;
                investedIndustry: z.ZodOptional<z.ZodArray<z.ZodString>>;
                investedRound: z.ZodOptional<z.ZodArray<z.ZodString>>;
                investorActivity: z.ZodOptional<z.ZodObject<{
                    averageAmountInvestedUsdRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                    largestAmountInvestedUsdRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                    smallestAmountInvestedUsdRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                    totalAmountInvestedUsdRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                    totalInvestmentRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../int/range.ts").IntRangeSchemaInput, z.core.$ZodTypeInternals<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../int/range.ts").IntRangeSchemaInput>>>>;
                }, z.core.$strip>>;
                investorEntityId: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                investorFamilyEntityId: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                investorName: z.ZodOptional<z.ZodArray<z.ZodString>>;
                investorNameMatch: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                    any: "any";
                    every: "every";
                }>>>;
                lastRoundYearRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../int/range.ts").IntRangeSchemaInput, z.core.$ZodTypeInternals<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../int/range.ts").IntRangeSchemaInput>>>>;
                rankByInvestmentActivity: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                round: z.ZodOptional<z.ZodArray<z.ZodString>>;
                totalRaisedRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                valuationRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
            }, z.core.$strip>>;
            hasFundraising: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            headquartersCity: z.ZodOptional<z.ZodArray<z.ZodString>>;
            headquartersCountry: z.ZodOptional<z.ZodArray<z.ZodString>>;
            headquartersState: z.ZodOptional<z.ZodArray<z.ZodString>>;
            industry: z.ZodOptional<z.ZodArray<z.ZodString>>;
            investorPopulation: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            letter: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            location: z.ZodOptional<z.ZodArray<z.ZodString>>;
            logoOption: z.ZodOptional<z.ZodObject<{
                sortPriority: z.ZodOptional<z.ZodEnum<{
                    ANY_LOGO_FIRST: "ANY_LOGO_FIRST";
                    NONE: "NONE";
                    REAL_LOGO_FIRST: "REAL_LOGO_FIRST";
                }>>;
            }, z.core.$strip>>;
            mainProduct: z.ZodOptional<z.ZodArray<z.ZodString>>;
            noteworthyOnly: z.ZodOptional<z.ZodBoolean>;
            operatingLocation: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                city: z.ZodOptional<z.ZodArray<z.ZodString>>;
                latitude: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                longitude: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                postalCode: z.ZodOptional<z.ZodArray<z.ZodString>>;
                radiusKm: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                state: z.ZodOptional<z.ZodArray<z.ZodString>>;
            }, z.core.$strip>>>;
            operatingStatus: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                Acquired: "Acquired";
                "Acquired Subsidiary": "Acquired Subsidiary";
                Closed: "Closed";
                "Closed (Acquihire)": "Closed (Acquihire)";
                Inactive: "Inactive";
                Operating: "Operating";
            }>>>;
            originCountry: z.ZodOptional<z.ZodArray<z.ZodString>>;
            person: z.ZodOptional<z.ZodArray<z.ZodString>>;
            portfolioHeadquartersCity: z.ZodOptional<z.ZodArray<z.ZodString>>;
            portfolioHeadquartersCountry: z.ZodOptional<z.ZodArray<z.ZodString>>;
            portfolioHeadquartersState: z.ZodOptional<z.ZodArray<z.ZodString>>;
            qualityGate: z.ZodOptional<z.ZodEnum<{
                COMPANY_LISTING_READY: "COMPANY_LISTING_READY";
                NONE: "NONE";
            }>>;
            rankByProminence: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            semanticQuery: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            slug: z.ZodOptional<z.ZodArray<z.ZodString>>;
            stage: z.ZodOptional<z.ZodArray<z.ZodString>>;
            standardizedClassification: z.ZodOptional<z.ZodArray<z.ZodType<{
                category: string;
                code?: number | null | undefined;
                codeText?: string | null | undefined;
                edition?: string | null | undefined;
                hasEdition?: boolean | null | undefined;
            }, import("../standardized/classification-filter.ts").StandardizedClassificationFilterSchemaInput, z.core.$ZodTypeInternals<{
                category: string;
                code?: number | null | undefined;
                codeText?: string | null | undefined;
                edition?: string | null | undefined;
                hasEdition?: boolean | null | undefined;
            }, import("../standardized/classification-filter.ts").StandardizedClassificationFilterSchemaInput>>>>;
            suppressLateStage: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            suppressNonOperating: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            suppressZeroTotalRaised: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            tag: z.ZodOptional<z.ZodArray<z.ZodString>>;
            textSearch: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            typeCustomer: z.ZodOptional<z.ZodArray<z.ZodString>>;
            typeInvestor: z.ZodOptional<z.ZodArray<z.ZodString>>;
            typeModel: z.ZodOptional<z.ZodArray<z.ZodString>>;
            typeOwnership: z.ZodOptional<z.ZodArray<z.ZodString>>;
            typeRecord: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                "Business Line": "Business Line";
                Company: "Company";
                Fund: "Fund";
                Government: "Government";
                "Investment Firm": "Investment Firm";
                Nonprofit: "Nonprofit";
                Organization: "Organization";
                Product: "Product";
                Service: "Service";
            }>>>;
            typeRegulatory: z.ZodOptional<z.ZodArray<z.ZodString>>;
            typeRevenue: z.ZodOptional<z.ZodArray<z.ZodString>>;
            typeTechnologyUsed: z.ZodOptional<z.ZodArray<z.ZodString>>;
            uniqueId: z.ZodOptional<z.ZodArray<z.ZodType<{
                identifier?: string | null | undefined;
                idType: string;
            }, import("../entity/unique-id-filter.ts").EntityUniqueIdFilterSchemaInput, z.core.$ZodTypeInternals<{
                identifier?: string | null | undefined;
                idType: string;
            }, import("../entity/unique-id-filter.ts").EntityUniqueIdFilterSchemaInput>>>>;
            url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            urlDomain: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            urlMatchMode: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                domain: "domain";
                hostPath: "hostPath";
            }>>>;
            urlType: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            yearFoundedRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                max?: number | null | undefined;
                min?: number | null | undefined;
            }, import("../int/range.ts").IntRangeSchemaInput, z.core.$ZodTypeInternals<{
                max?: number | null | undefined;
                min?: number | null | undefined;
            }, import("../int/range.ts").IntRangeSchemaInput>>>>;
        }, z.core.$strict>;
        orderBy: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            id: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            value: z.ZodString;
        }, z.core.$strip>>>;
        page: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
        personFilter: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            additionalAssociation: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                entityFilter: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    acceleratorBrand: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    acceleratorCohort: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    acceleratorName: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    acceleratorParticipation: z.ZodOptional<z.ZodArray<z.ZodType<{
                        acceleratorEntityId: string;
                        detail: {
                            batch: string;
                            program?: string | null | undefined;
                        };
                    }, import("../accelerator/participation-filter.ts").AcceleratorParticipationFilterSchemaInput, z.core.$ZodTypeInternals<{
                        acceleratorEntityId: string;
                        detail: {
                            batch: string;
                            program?: string | null | undefined;
                        };
                    }, import("../accelerator/participation-filter.ts").AcceleratorParticipationFilterSchemaInput>>>>;
                    acceleratorStatus: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    affinity: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    closedLast: z.ZodOptional<z.ZodBoolean>;
                    employeeCountRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                        matchMode?: string | null | undefined;
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../employee/count-range.ts").EmployeeCountRangeSchemaInput, z.core.$ZodTypeInternals<{
                        matchMode?: string | null | undefined;
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../employee/count-range.ts").EmployeeCountRangeSchemaInput>>>>;
                    entityId: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                    entityName: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    featured: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                    fundraiseActivity: z.ZodOptional<z.ZodObject<{
                        amountInvestedRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                        amountRaisedRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                        dateAnnouncedRange: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                            max: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
                            min: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
                        }, z.core.$strip>>>;
                        dateFundingCompleteRange: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                            max: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
                            min: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
                        }, z.core.$strip>>>;
                        investedAmountRaisedRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                        investedCompanyName: z.ZodOptional<z.ZodArray<z.ZodString>>;
                        investedCountry: z.ZodOptional<z.ZodArray<z.ZodString>>;
                        investedIndustry: z.ZodOptional<z.ZodArray<z.ZodString>>;
                        investedRound: z.ZodOptional<z.ZodArray<z.ZodString>>;
                        investorActivity: z.ZodOptional<z.ZodObject<{
                            averageAmountInvestedUsdRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                                max?: number | null | undefined;
                                min?: number | null | undefined;
                            }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                                max?: number | null | undefined;
                                min?: number | null | undefined;
                            }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                            largestAmountInvestedUsdRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                                max?: number | null | undefined;
                                min?: number | null | undefined;
                            }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                                max?: number | null | undefined;
                                min?: number | null | undefined;
                            }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                            smallestAmountInvestedUsdRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                                max?: number | null | undefined;
                                min?: number | null | undefined;
                            }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                                max?: number | null | undefined;
                                min?: number | null | undefined;
                            }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                            totalAmountInvestedUsdRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                                max?: number | null | undefined;
                                min?: number | null | undefined;
                            }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                                max?: number | null | undefined;
                                min?: number | null | undefined;
                            }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                            totalInvestmentRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                                max?: number | null | undefined;
                                min?: number | null | undefined;
                            }, import("../int/range.ts").IntRangeSchemaInput, z.core.$ZodTypeInternals<{
                                max?: number | null | undefined;
                                min?: number | null | undefined;
                            }, import("../int/range.ts").IntRangeSchemaInput>>>>;
                        }, z.core.$strip>>;
                        investorEntityId: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                        investorFamilyEntityId: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                        investorName: z.ZodOptional<z.ZodArray<z.ZodString>>;
                        investorNameMatch: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                            any: "any";
                            every: "every";
                        }>>>;
                        lastRoundYearRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../int/range.ts").IntRangeSchemaInput, z.core.$ZodTypeInternals<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../int/range.ts").IntRangeSchemaInput>>>>;
                        rankByInvestmentActivity: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                        round: z.ZodOptional<z.ZodArray<z.ZodString>>;
                        totalRaisedRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                        valuationRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                    }, z.core.$strip>>;
                    hasFundraising: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                    headquartersCity: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    headquartersCountry: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    headquartersState: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    industry: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    investorPopulation: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                    letter: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    location: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    logoOption: z.ZodOptional<z.ZodObject<{
                        sortPriority: z.ZodOptional<z.ZodEnum<{
                            ANY_LOGO_FIRST: "ANY_LOGO_FIRST";
                            NONE: "NONE";
                            REAL_LOGO_FIRST: "REAL_LOGO_FIRST";
                        }>>;
                    }, z.core.$strip>>;
                    mainProduct: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    noteworthyOnly: z.ZodOptional<z.ZodBoolean>;
                    operatingLocation: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        city: z.ZodOptional<z.ZodArray<z.ZodString>>;
                        latitude: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        longitude: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        postalCode: z.ZodOptional<z.ZodArray<z.ZodString>>;
                        radiusKm: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                        state: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    }, z.core.$strip>>>;
                    operatingStatus: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                        Acquired: "Acquired";
                        "Acquired Subsidiary": "Acquired Subsidiary";
                        Closed: "Closed";
                        "Closed (Acquihire)": "Closed (Acquihire)";
                        Inactive: "Inactive";
                        Operating: "Operating";
                    }>>>;
                    originCountry: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    person: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    portfolioHeadquartersCity: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    portfolioHeadquartersCountry: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    portfolioHeadquartersState: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    qualityGate: z.ZodOptional<z.ZodEnum<{
                        COMPANY_LISTING_READY: "COMPANY_LISTING_READY";
                        NONE: "NONE";
                    }>>;
                    rankByProminence: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                    slug: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    stage: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    standardizedClassification: z.ZodOptional<z.ZodArray<z.ZodType<{
                        category: string;
                        code?: number | null | undefined;
                        codeText?: string | null | undefined;
                        edition?: string | null | undefined;
                        hasEdition?: boolean | null | undefined;
                    }, import("../standardized/classification-filter.ts").StandardizedClassificationFilterSchemaInput, z.core.$ZodTypeInternals<{
                        category: string;
                        code?: number | null | undefined;
                        codeText?: string | null | undefined;
                        edition?: string | null | undefined;
                        hasEdition?: boolean | null | undefined;
                    }, import("../standardized/classification-filter.ts").StandardizedClassificationFilterSchemaInput>>>>;
                    suppressLateStage: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                    suppressNonOperating: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                    suppressZeroTotalRaised: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                    tag: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    textSearch: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    typeCustomer: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    typeInvestor: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    typeModel: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    typeOwnership: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    typeRecord: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                        "Business Line": "Business Line";
                        Company: "Company";
                        Fund: "Fund";
                        Government: "Government";
                        "Investment Firm": "Investment Firm";
                        Nonprofit: "Nonprofit";
                        Organization: "Organization";
                        Product: "Product";
                        Service: "Service";
                    }>>>;
                    typeRegulatory: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    typeRevenue: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    typeTechnologyUsed: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    uniqueId: z.ZodOptional<z.ZodArray<z.ZodType<{
                        identifier?: string | null | undefined;
                        idType: string;
                    }, import("../entity/unique-id-filter.ts").EntityUniqueIdFilterSchemaInput, z.core.$ZodTypeInternals<{
                        identifier?: string | null | undefined;
                        idType: string;
                    }, import("../entity/unique-id-filter.ts").EntityUniqueIdFilterSchemaInput>>>>;
                    url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    urlDomain: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    urlMatchMode: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                        domain: "domain";
                        hostPath: "hostPath";
                    }>>>;
                    urlType: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                    yearFoundedRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../int/range.ts").IntRangeSchemaInput, z.core.$ZodTypeInternals<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../int/range.ts").IntRangeSchemaInput>>>>;
                }, z.core.$strict>>>;
                isCurrent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                personTitle: z.ZodOptional<z.ZodArray<z.ZodString>>;
            }, z.core.$strip>>>;
            arrayFilter: z.ZodOptional<z.ZodObject<{
                amountInvestedRange: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>>;
                amountRaisedRange: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>>;
                entityName: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
                investedCompany: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
                personTitle: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
                round: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodString>>>;
                totalInvestmentCount: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../int/range.ts").IntRangeSchemaInput, z.core.$ZodTypeInternals<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../int/range.ts").IntRangeSchemaInput>>>>>;
                typeRecord: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodEnum<{
                    "Business Line": "Business Line";
                    Company: "Company";
                    Fund: "Fund";
                    Government: "Government";
                    "Investment Firm": "Investment Firm";
                    Nonprofit: "Nonprofit";
                    Organization: "Organization";
                    Product: "Product";
                    Service: "Service";
                }>>>>;
            }, z.core.$strip>>;
            entityFilter: z.ZodOptional<z.ZodObject<{
                acceleratorBrand: z.ZodOptional<z.ZodArray<z.ZodString>>;
                acceleratorCohort: z.ZodOptional<z.ZodArray<z.ZodString>>;
                acceleratorName: z.ZodOptional<z.ZodArray<z.ZodString>>;
                acceleratorParticipation: z.ZodOptional<z.ZodArray<z.ZodType<{
                    acceleratorEntityId: string;
                    detail: {
                        batch: string;
                        program?: string | null | undefined;
                    };
                }, import("../accelerator/participation-filter.ts").AcceleratorParticipationFilterSchemaInput, z.core.$ZodTypeInternals<{
                    acceleratorEntityId: string;
                    detail: {
                        batch: string;
                        program?: string | null | undefined;
                    };
                }, import("../accelerator/participation-filter.ts").AcceleratorParticipationFilterSchemaInput>>>>;
                acceleratorStatus: z.ZodOptional<z.ZodArray<z.ZodString>>;
                affinity: z.ZodOptional<z.ZodArray<z.ZodString>>;
                closedLast: z.ZodOptional<z.ZodBoolean>;
                employeeCountRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                    matchMode?: string | null | undefined;
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../employee/count-range.ts").EmployeeCountRangeSchemaInput, z.core.$ZodTypeInternals<{
                    matchMode?: string | null | undefined;
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../employee/count-range.ts").EmployeeCountRangeSchemaInput>>>>;
                entityId: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                entityName: z.ZodOptional<z.ZodArray<z.ZodString>>;
                featured: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                fundraiseActivity: z.ZodOptional<z.ZodObject<{
                    amountInvestedRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                    amountRaisedRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                    dateAnnouncedRange: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        max: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
                        min: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
                    }, z.core.$strip>>>;
                    dateFundingCompleteRange: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                        max: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
                        min: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
                    }, z.core.$strip>>>;
                    investedAmountRaisedRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                    investedCompanyName: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    investedCountry: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    investedIndustry: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    investedRound: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    investorActivity: z.ZodOptional<z.ZodObject<{
                        averageAmountInvestedUsdRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                        largestAmountInvestedUsdRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                        smallestAmountInvestedUsdRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                        totalAmountInvestedUsdRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                        totalInvestmentRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../int/range.ts").IntRangeSchemaInput, z.core.$ZodTypeInternals<{
                            max?: number | null | undefined;
                            min?: number | null | undefined;
                        }, import("../int/range.ts").IntRangeSchemaInput>>>>;
                    }, z.core.$strip>>;
                    investorEntityId: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                    investorFamilyEntityId: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
                    investorName: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    investorNameMatch: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                        any: "any";
                        every: "every";
                    }>>>;
                    lastRoundYearRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../int/range.ts").IntRangeSchemaInput, z.core.$ZodTypeInternals<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../int/range.ts").IntRangeSchemaInput>>>>;
                    rankByInvestmentActivity: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                    round: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    totalRaisedRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                    valuationRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                        max?: number | null | undefined;
                        min?: number | null | undefined;
                    }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                }, z.core.$strip>>;
                hasFundraising: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                headquartersCity: z.ZodOptional<z.ZodArray<z.ZodString>>;
                headquartersCountry: z.ZodOptional<z.ZodArray<z.ZodString>>;
                headquartersState: z.ZodOptional<z.ZodArray<z.ZodString>>;
                industry: z.ZodOptional<z.ZodArray<z.ZodString>>;
                investorPopulation: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                letter: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                location: z.ZodOptional<z.ZodArray<z.ZodString>>;
                logoOption: z.ZodOptional<z.ZodObject<{
                    sortPriority: z.ZodOptional<z.ZodEnum<{
                        ANY_LOGO_FIRST: "ANY_LOGO_FIRST";
                        NONE: "NONE";
                        REAL_LOGO_FIRST: "REAL_LOGO_FIRST";
                    }>>;
                }, z.core.$strip>>;
                mainProduct: z.ZodOptional<z.ZodArray<z.ZodString>>;
                noteworthyOnly: z.ZodOptional<z.ZodBoolean>;
                operatingLocation: z.ZodOptional<z.ZodNullable<z.ZodObject<{
                    city: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    latitude: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    longitude: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    postalCode: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    radiusKm: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
                    state: z.ZodOptional<z.ZodArray<z.ZodString>>;
                }, z.core.$strip>>>;
                operatingStatus: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                    Acquired: "Acquired";
                    "Acquired Subsidiary": "Acquired Subsidiary";
                    Closed: "Closed";
                    "Closed (Acquihire)": "Closed (Acquihire)";
                    Inactive: "Inactive";
                    Operating: "Operating";
                }>>>;
                originCountry: z.ZodOptional<z.ZodArray<z.ZodString>>;
                person: z.ZodOptional<z.ZodArray<z.ZodString>>;
                portfolioHeadquartersCity: z.ZodOptional<z.ZodArray<z.ZodString>>;
                portfolioHeadquartersCountry: z.ZodOptional<z.ZodArray<z.ZodString>>;
                portfolioHeadquartersState: z.ZodOptional<z.ZodArray<z.ZodString>>;
                qualityGate: z.ZodOptional<z.ZodEnum<{
                    COMPANY_LISTING_READY: "COMPANY_LISTING_READY";
                    NONE: "NONE";
                }>>;
                rankByProminence: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                slug: z.ZodOptional<z.ZodArray<z.ZodString>>;
                stage: z.ZodOptional<z.ZodArray<z.ZodString>>;
                standardizedClassification: z.ZodOptional<z.ZodArray<z.ZodType<{
                    category: string;
                    code?: number | null | undefined;
                    codeText?: string | null | undefined;
                    edition?: string | null | undefined;
                    hasEdition?: boolean | null | undefined;
                }, import("../standardized/classification-filter.ts").StandardizedClassificationFilterSchemaInput, z.core.$ZodTypeInternals<{
                    category: string;
                    code?: number | null | undefined;
                    codeText?: string | null | undefined;
                    edition?: string | null | undefined;
                    hasEdition?: boolean | null | undefined;
                }, import("../standardized/classification-filter.ts").StandardizedClassificationFilterSchemaInput>>>>;
                suppressLateStage: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                suppressNonOperating: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                suppressZeroTotalRaised: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
                tag: z.ZodOptional<z.ZodArray<z.ZodString>>;
                textSearch: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                typeCustomer: z.ZodOptional<z.ZodArray<z.ZodString>>;
                typeInvestor: z.ZodOptional<z.ZodArray<z.ZodString>>;
                typeModel: z.ZodOptional<z.ZodArray<z.ZodString>>;
                typeOwnership: z.ZodOptional<z.ZodArray<z.ZodString>>;
                typeRecord: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                    "Business Line": "Business Line";
                    Company: "Company";
                    Fund: "Fund";
                    Government: "Government";
                    "Investment Firm": "Investment Firm";
                    Nonprofit: "Nonprofit";
                    Organization: "Organization";
                    Product: "Product";
                    Service: "Service";
                }>>>;
                typeRegulatory: z.ZodOptional<z.ZodArray<z.ZodString>>;
                typeRevenue: z.ZodOptional<z.ZodArray<z.ZodString>>;
                typeTechnologyUsed: z.ZodOptional<z.ZodArray<z.ZodString>>;
                uniqueId: z.ZodOptional<z.ZodArray<z.ZodType<{
                    identifier?: string | null | undefined;
                    idType: string;
                }, import("../entity/unique-id-filter.ts").EntityUniqueIdFilterSchemaInput, z.core.$ZodTypeInternals<{
                    identifier?: string | null | undefined;
                    idType: string;
                }, import("../entity/unique-id-filter.ts").EntityUniqueIdFilterSchemaInput>>>>;
                url: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                urlDomain: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                urlMatchMode: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                    domain: "domain";
                    hostPath: "hostPath";
                }>>>;
                urlType: z.ZodOptional<z.ZodNullable<z.ZodString>>;
                yearFoundedRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../int/range.ts").IntRangeSchemaInput, z.core.$ZodTypeInternals<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../int/range.ts").IntRangeSchemaInput>>>>;
            }, z.core.$strict>>;
            entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
            entitySlug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            firstName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            hasRealPhoto: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            includeAddress: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            includeUrl: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            investorActivity: z.ZodOptional<z.ZodObject<{
                averageAmountInvestedUsdRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                largestAmountInvestedUsdRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                smallestAmountInvestedUsdRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                totalAmountInvestedUsdRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput, z.core.$ZodTypeInternals<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../decimal/range.ts").DecimalRangeSchemaInput>>>>;
                totalInvestmentRange: z.ZodOptional<z.ZodArray<z.ZodType<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../int/range.ts").IntRangeSchemaInput, z.core.$ZodTypeInternals<{
                    max?: number | null | undefined;
                    min?: number | null | undefined;
                }, import("../int/range.ts").IntRangeSchemaInput>>>>;
            }, z.core.$strip>>;
            isCurrent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            lastName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            leadInvestorOnly: z.ZodOptional<z.ZodBoolean>;
            letter: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            nameQuery: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            personId: z.ZodOptional<z.ZodArray<z.ZodUUID>>;
            personName: z.ZodOptional<z.ZodArray<z.ZodString>>;
            rankByEmployer: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
            role: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            search: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            semanticQuery: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            status: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            tenure: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
                ANY: "ANY";
                CURRENT: "CURRENT";
                PAST: "PAST";
            }>>>;
        }, z.core.$strip>>>;
        size: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    }, z.core.$strip>;
    updatedAt: z.ZodISODateTime;
}, z.core.$strip>;
type SavedViewDefinition = z.infer<typeof SavedViewSchemaDefinition>;
export interface SavedViewSchemaInput extends z.input<typeof SavedViewSchemaDefinition> {
}
/**
 * Canonical saved-view resource owned by the authenticated app user.
 *
 * @openapiSchema SavedView
 * @contractShape saved.view
 * @contractRole canonical
 */
export declare const SavedViewSchema: z.ZodType<SavedViewDefinition, SavedViewSchemaInput>;
export type SavedView = z.infer<typeof SavedViewSchema>;
export {};
