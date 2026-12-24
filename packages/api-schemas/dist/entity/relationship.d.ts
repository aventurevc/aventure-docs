import { z } from "zod/v4";
declare const EntityRelationshipSchemaDefinition: z.ZodObject<{
    asOf: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    buyerSignals: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        employeeCount: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            asOfDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            fact: z.ZodType<{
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
            }, import("./research-fact-value.ts").EntityResearchFactValueSchemaInput, z.core.$ZodTypeInternals<{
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
            }, import("./research-fact-value.ts").EntityResearchFactValueSchemaInput>>;
            id: z.ZodString;
        }, z.core.$strip>>>;
        hq: z.ZodOptional<z.ZodNullable<z.ZodObject<{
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
        industry: z.ZodArray<z.ZodString>;
        short: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        totalRaisedUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    cohortEnd: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    comparisonSignals: z.ZodOptional<z.ZodNullable<z.ZodObject<{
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
        }, z.core.$strip>>>;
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
        fundingStage: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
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
        marketValuation: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            cashAndShortTermInvestmentsUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            closePriceUsd: z.ZodNumber;
            computedAt: z.ZodISODateTime;
            ebitdaMargin: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            enterpriseValueUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            evToEbit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            evToEbitda: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            evToFreeCashFlow: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            evToGrossProfit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            evToRevenue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            exchange: z.ZodOptional<z.ZodNullable<z.ZodString>>;
            freeCashFlowMargin: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            grossMargin: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            ltmEbitdaUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            ltmEbitUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            ltmFreeCashFlowUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            ltmGrossProfitUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            ltmNetIncomeUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            ltmOperatingCashFlowUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            ltmRevenueUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            marketCapUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            netDebtUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            netMargin: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            operatingMargin: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            priceDate: z.ZodISODate;
            priceSource: z.ZodString;
            priceStatus: z.ZodString;
            priceToEarnings: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            revenueGrowthYoy: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            sharesOutstanding: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            ticker: z.ZodString;
            totalDebtUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>>>;
        ownership: z.ZodArray<z.ZodString>;
        pricingModel: z.ZodArray<z.ZodString>;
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
        sellsTo: z.ZodArray<z.ZodString>;
        short: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        totalRaised: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        website: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
    counterpartEvidence: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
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
    }, import("./counterpart-evidence.ts").EntityCounterpartEvidenceSchemaInput, z.core.$ZodTypeInternals<{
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
    }, import("./counterpart-evidence.ts").EntityCounterpartEvidenceSchemaInput>>>>>;
    createdAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    detail: z.ZodOptional<z.ZodNullable<z.ZodString>>;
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
    }, z.core.$strip>;
    id: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    isCurrent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    isPrimary: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    marketValuation: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        cashAndShortTermInvestmentsUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        closePriceUsd: z.ZodNumber;
        computedAt: z.ZodISODateTime;
        ebitdaMargin: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        enterpriseValueUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        evToEbit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        evToEbitda: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        evToFreeCashFlow: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        evToGrossProfit: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        evToRevenue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        exchange: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        freeCashFlowMargin: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        grossMargin: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        ltmEbitdaUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        ltmEbitUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        ltmFreeCashFlowUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        ltmGrossProfitUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        ltmNetIncomeUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        ltmOperatingCashFlowUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        ltmRevenueUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        marketCapUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        netDebtUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        netMargin: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        operatingMargin: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        priceDate: z.ZodISODate;
        priceSource: z.ZodString;
        priceStatus: z.ZodString;
        priceToEarnings: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        revenueGrowthYoy: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        sharesOutstanding: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        ticker: z.ZodString;
        totalDebtUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    }, z.core.$strip>>>;
    matchedOffering: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodObject<{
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
    }, z.core.$strip>>>>;
    offering: z.ZodOptional<z.ZodNullable<z.ZodObject<{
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
    }, z.core.$strip>>>;
    profileStatus: z.ZodOptional<z.ZodNullable<z.ZodObject<{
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
    }, z.core.$strip>>>;
    publicSource: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        lastFetchedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        publishedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
        recordedAt: z.ZodISODateTime;
        sourceDetail: z.ZodString;
    }, z.core.$strip>>>;
    relationship: z.ZodArray<z.ZodObject</*elided*/ any, z.core.$strip>>;
    relationshipType: z.ZodString;
    screenshotUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    screenshotVariant: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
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
    sourceEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    targetEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
}, z.core.$strip>;
type EntityRelationshipDefinition = z.infer<typeof EntityRelationshipSchemaDefinition>;
export interface EntityRelationshipSchemaInput extends z.input<typeof EntityRelationshipSchemaDefinition> {
}
/**
 * A relationship between two entities, described from the requested entity toward the related one
 *
 * @openapiSchema EntityRelationship
 * @contractShape entity.relationship
 * @contractRole canonical
 */
export declare const EntityRelationshipSchema: z.ZodType<EntityRelationshipDefinition, EntityRelationshipSchemaInput>;
export type EntityRelationship = z.infer<typeof EntityRelationshipSchema>;
export {};
