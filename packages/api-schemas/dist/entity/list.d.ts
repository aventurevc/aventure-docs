import { z } from "zod/v4";
declare const EntityListSchemaDefinition: z.ZodObject<{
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
                alternativeDba: "alternativeDba";
                relatedLegal: "relatedLegal";
            }>, z.ZodString]> & {
                enum: {
                    alternativeDba: "alternativeDba";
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
            type: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
                alternativeDba: "alternativeDba";
                relatedLegal: "relatedLegal";
            }>, z.ZodString]> & {
                enum: {
                    alternativeDba: "alternativeDba";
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
            status?: string | null | undefined;
            statusChecked?: string | null | undefined;
            updatedAt?: string | null | undefined;
            url: string;
            urlType: string;
        }[];
    }, import("./enrichment.ts").EntityEnrichmentSchemaInput, z.core.$ZodTypeInternals<{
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
            status?: string | null | undefined;
            statusChecked?: string | null | undefined;
            updatedAt?: string | null | undefined;
            url: string;
            urlType: string;
        }[];
    }, import("./enrichment.ts").EntityEnrichmentSchemaInput>>;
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
                    type: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
                        alternativeDba: "alternativeDba";
                        relatedLegal: "relatedLegal";
                    }>, z.ZodString]> & {
                        enum: {
                            alternativeDba: "alternativeDba";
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
                    type: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
                        alternativeDba: "alternativeDba";
                        relatedLegal: "relatedLegal";
                    }>, z.ZodString]> & {
                        enum: {
                            alternativeDba: "alternativeDba";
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
        }, import("./fundraise-investor-join.ts").EntityFundraiseInvestorJoinSchemaInput, z.core.$ZodTypeInternals<{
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
        }, import("./fundraise-investor-join.ts").EntityFundraiseInvestorJoinSchemaInput>>>>>;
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
        roundKind: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            Canceled: "Canceled";
            "Issuer Financing": "Issuer Financing";
            "Secondary Sale": "Secondary Sale";
            "Take Private": "Take Private";
        }>>>;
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
                type: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
                    alternativeDba: "alternativeDba";
                    relatedLegal: "relatedLegal";
                }>, z.ZodString]> & {
                    enum: {
                        alternativeDba: "alternativeDba";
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
        }, import("./research-detail.ts").EntityResearchDetailSchemaInput, z.core.$ZodTypeInternals<{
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
        }, import("./research-detail.ts").EntityResearchDetailSchemaInput>>>>;
        shortDescription: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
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
    }, import("./list-research.ts").EntityListResearchSchemaInput, z.core.$ZodTypeInternals<{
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
    }, import("./list-research.ts").EntityListResearchSchemaInput>>;
    semanticMatch: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        computedAt: z.ZodISODateTime;
        cosineDistance: z.ZodNumber;
        cosineScore: z.ZodNumber;
        modelVersion: z.ZodString;
        rank: z.ZodInt;
        sourceHash: z.ZodString;
        sourceId: z.ZodString;
        sourceType: z.ZodUnion<readonly [z.ZodEnum<{
            agentHelpDoc: "agentHelpDoc";
            blogPost: "blogPost";
            classificationCode: "classificationCode";
            classificationTag: "classificationTag";
            entity: "entity";
            newsArticle: "newsArticle";
            person: "person";
            product: "product";
            researchSnippet: "researchSnippet";
            service: "service";
            sourceDocument: "sourceDocument";
            text: "text";
        }>, z.ZodString]> & {
            enum: {
                agentHelpDoc: "agentHelpDoc";
                blogPost: "blogPost";
                classificationCode: "classificationCode";
                classificationTag: "classificationTag";
                entity: "entity";
                newsArticle: "newsArticle";
                person: "person";
                product: "product";
                researchSnippet: "researchSnippet";
                service: "service";
                sourceDocument: "sourceDocument";
                text: "text";
            };
        };
    }, z.core.$strip>>>;
}, z.core.$strip>;
type EntityListDefinition = z.infer<typeof EntityListSchemaDefinition>;
export interface EntityListSchemaInput extends z.input<typeof EntityListSchemaDefinition> {
}
/**
 * Entity row returned by list and batch-list reads. It includes core identity, additional data, research details, accelerator participation, funding rounds, and which profile pages exist (core.sitemap), but not the relationship, newsArticle, person, and research snippet sections that detail reads return. List rows show only current classifications; to see past ones, call the entity classifications endpoint with includeInactive=true. Addresses are a few current locations, not every office; use the entity addresses endpoint to list every office and association.
 *
 * @openapiSchema EntityList
 * @contractShape entity.list
 * @contractRole canonical
 */
export declare const EntityListSchema: z.ZodType<EntityListDefinition, EntityListSchemaInput>;
export type EntityList = z.infer<typeof EntityListSchema>;
export {};
