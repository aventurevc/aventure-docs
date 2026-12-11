import { z } from "zod/v4";
declare const PagePersonInvestorParticipationSchemaDefinition: z.ZodObject<{
    content: z.ZodOptional<z.ZodArray<z.ZodType<{
        investorAttribution: {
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
        };
        round: {
            round: string;
        }[];
        roundCount: number;
    }, import("./investor-participation.ts").PersonInvestorParticipationSchemaInput, z.core.$ZodTypeInternals<{
        investorAttribution: {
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
        };
        round: {
            round: string;
        }[];
        roundCount: number;
    }, import("./investor-participation.ts").PersonInvestorParticipationSchemaInput>>>>;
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
type PagePersonInvestorParticipationDefinition = z.infer<typeof PagePersonInvestorParticipationSchemaDefinition>;
export interface PagePersonInvestorParticipationSchemaInput extends z.input<typeof PagePersonInvestorParticipationSchemaDefinition> {
}
/**
 * @openapiSchema PagePersonInvestorParticipation
 * @contractShape person.page-investor-participation
 * @contractRole canonical
 * @ownerModule person/page-investor-participation.ts
 */
export declare const PagePersonInvestorParticipationSchema: z.ZodType<PagePersonInvestorParticipationDefinition, PagePersonInvestorParticipationSchemaInput>;
export type PagePersonInvestorParticipation = z.infer<typeof PagePersonInvestorParticipationSchema>;
export {};
