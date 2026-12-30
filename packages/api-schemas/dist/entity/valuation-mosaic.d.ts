import { z } from "zod/v4";
declare const EntityValuationMosaicSchemaDefinition: z.ZodObject<{
    computedAt: z.ZodISODateTime;
    entityId: z.ZodUUID;
    history: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        chapter: z.ZodArray<z.ZodType<{
            detail: string;
            from: string;
            headline: string;
            kind: string;
            title: string;
            to: string;
        }, import("../valuation/chapter.ts").ValuationChapterSchemaInput, z.core.$ZodTypeInternals<{
            detail: string;
            from: string;
            headline: string;
            kind: string;
            title: string;
            to: string;
        }, import("../valuation/chapter.ts").ValuationChapterSchemaInput>>>;
        link: z.ZodArray<z.ZodType<{
            annualGrowthPct?: number | null | undefined;
            method: string;
            sample: {
                date: string;
                highUsd: number;
                lowUsd: number;
                valueUsd: number;
            }[];
        }, import("../valuation/history-link.ts").ValuationHistoryLinkSchemaInput, z.core.$ZodTypeInternals<{
            annualGrowthPct?: number | null | undefined;
            method: string;
            sample: {
                date: string;
                highUsd: number;
                lowUsd: number;
                valueUsd: number;
            }[];
        }, import("../valuation/history-link.ts").ValuationHistoryLinkSchemaInput>>>;
        market: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            close: z.ZodArray<z.ZodType<{
                date: string;
                priceUsd: number;
                valueText: string;
                valueUsd: number;
            }, import("../valuation/market-close.ts").ValuationMarketCloseSchemaInput, z.core.$ZodTypeInternals<{
                date: string;
                priceUsd: number;
                valueText: string;
                valueUsd: number;
            }, import("../valuation/market-close.ts").ValuationMarketCloseSchemaInput>>>;
            listedOn: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
            sharesAsOf: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
            sharesOutstanding: z.ZodNumber;
            ticker: z.ZodString;
        }, z.core.$strip>>>;
        note: z.ZodString;
        point: z.ZodArray<z.ZodType<{
            date: string;
            fundraiseTransactionId?: string | null | undefined;
            highUsd?: number | null | undefined;
            kind: string;
            lowUsd?: number | null | undefined;
            plotDate: string;
            secondarySale?: boolean | null | undefined;
            valueText: string;
            valueUsd: number;
        }, import("../valuation/history-point.ts").ValuationHistoryPointSchemaInput, z.core.$ZodTypeInternals<{
            date: string;
            fundraiseTransactionId?: string | null | undefined;
            highUsd?: number | null | undefined;
            kind: string;
            lowUsd?: number | null | undefined;
            plotDate: string;
            secondarySale?: boolean | null | undefined;
            valueText: string;
            valueUsd: number;
        }, import("../valuation/history-point.ts").ValuationHistoryPointSchemaInput>>>;
    }, z.core.$strip>>>;
    policyRevision: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    publicEquivalent: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        cohort: z.ZodUnion<readonly [z.ZodEnum<{
            COMPARABLE_PEER: "COMPARABLE_PEER";
            INDUSTRY: "INDUSTRY";
        }>, z.ZodString]> & {
            enum: {
                COMPARABLE_PEER: "COMPARABLE_PEER";
                INDUSTRY: "INDUSTRY";
            };
        };
        dataset: z.ZodType<{
            description: string;
            periodEnd: string;
            periodStart: string;
            sampleCount?: number | null | undefined;
        }, import("../valuation/dataset.ts").ValuationDatasetSchemaInput, z.core.$ZodTypeInternals<{
            description: string;
            periodEnd: string;
            periodStart: string;
            sampleCount?: number | null | undefined;
        }, import("../valuation/dataset.ts").ValuationDatasetSchemaInput>>;
        equityValue: z.ZodObject<{
            maxBound: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            minBound: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            p1: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            p10: z.ZodNumber;
            p25: z.ZodNumber;
            p5: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            p50: z.ZodNumber;
            p75: z.ZodNumber;
            p90: z.ZodNumber;
            p95: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            p99: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>;
        industry: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        marketValueToRevenue: z.ZodObject<{
            maxBound: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            minBound: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            p1: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            p10: z.ZodNumber;
            p25: z.ZodNumber;
            p5: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            p50: z.ZodNumber;
            p75: z.ZodNumber;
            p90: z.ZodNumber;
            p95: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
            p99: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        }, z.core.$strip>;
        multipleMetric: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
            EV_TO_EBITDA: "EV_TO_EBITDA";
            GROWTH_ADJUSTED_REVENUE: "GROWTH_ADJUSTED_REVENUE";
            MARKET_VALUE_TO_REVENUE: "MARKET_VALUE_TO_REVENUE";
            PERCENT_OF_RAUM: "PERCENT_OF_RAUM";
            PRICE_TO_BOOK: "PRICE_TO_BOOK";
            PRICE_TO_EARNINGS: "PRICE_TO_EARNINGS";
        }>, z.ZodString]> & {
            enum: {
                EV_TO_EBITDA: "EV_TO_EBITDA";
                GROWTH_ADJUSTED_REVENUE: "GROWTH_ADJUSTED_REVENUE";
                MARKET_VALUE_TO_REVENUE: "MARKET_VALUE_TO_REVENUE";
                PERCENT_OF_RAUM: "PERCENT_OF_RAUM";
                PRICE_TO_BOOK: "PRICE_TO_BOOK";
                PRICE_TO_EARNINGS: "PRICE_TO_EARNINGS";
            };
        }>>;
        peer: z.ZodArray<z.ZodType<{
            entityId: string;
            impliedEquityValueUsd?: number | null | undefined;
            marketValueToRevenue: number;
            name: string;
            priceDate: string;
            revenueGrowthPct?: number | null | undefined;
            slug: string;
            ticker: string;
        }, import("../valuation/public-peer.ts").ValuationPublicPeerSchemaInput, z.core.$ZodTypeInternals<{
            entityId: string;
            impliedEquityValueUsd?: number | null | undefined;
            marketValueToRevenue: number;
            name: string;
            priceDate: string;
            revenueGrowthPct?: number | null | undefined;
            slug: string;
            ticker: string;
        }, import("../valuation/public-peer.ts").ValuationPublicPeerSchemaInput>>>;
        priceDate: z.ZodISODate;
        revenue: z.ZodType<{
            amountUsd: number;
            kind: "ESTIMATED" | "STATED";
            periodEnd: string;
        }, import("../valuation/comparison-revenue.ts").ValuationComparisonRevenueSchemaInput, z.core.$ZodTypeInternals<{
            amountUsd: number;
            kind: "ESTIMATED" | "STATED";
            periodEnd: string;
        }, import("../valuation/comparison-revenue.ts").ValuationComparisonRevenueSchemaInput>>;
        stated: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            date: z.ZodString;
            postMoneyUsd: z.ZodNumber;
            shareOfPeerBelowPct: z.ZodNumber;
            valueToRevenue: z.ZodNumber;
        }, z.core.$strip>>>;
        story: z.ZodOptional<z.ZodNullable<z.ZodObject<{
            detail: z.ZodString;
            headline: z.ZodString;
            note: z.ZodString;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    round: z.ZodArray<z.ZodType<{
        amountBasis?: string | null | undefined;
        amountUsd?: number | null | undefined;
        concordanceScore?: number | null | undefined;
        date?: string | null | undefined;
        datePrecision?: string | null | undefined;
        estimate?: {
            maxBound?: number | null | undefined;
            minBound?: number | null | undefined;
            p1?: number | null | undefined;
            p10: number;
            p25: number;
            p5?: number | null | undefined;
            p50: number;
            p75: number;
            p90: number;
            p95?: number | null | undefined;
            p99?: number | null | undefined;
        } | null | undefined;
        estimateWithoutStated?: {
            maxBound?: number | null | undefined;
            minBound?: number | null | undefined;
            p1?: number | null | undefined;
            p10: number;
            p25: number;
            p5?: number | null | undefined;
            p50: number;
            p75: number;
            p90: number;
            p95?: number | null | undefined;
            p99?: number | null | undefined;
        } | null | undefined;
        evidence: {
            band: {
                maxBound?: number | null | undefined;
                minBound?: number | null | undefined;
                p1?: number | null | undefined;
                p10: number;
                p25: number;
                p5?: number | null | undefined;
                p50: number;
                p75: number;
                p90: number;
                p95?: number | null | undefined;
                p99?: number | null | undefined;
            };
            companyPath?: {
                earlier?: {
                    date: string;
                    fundraiseTransactionId: string;
                    postMoneyUsd: number;
                } | null | undefined;
                later?: {
                    date: string;
                    fundraiseTransactionId: string;
                    postMoneyUsd: number;
                } | null | undefined;
            } | null | undefined;
            dataset: {
                description: string;
                periodEnd: string;
                periodStart: string;
                sampleCount?: number | null | undefined;
            };
            evidenceClass?: string | null | undefined;
            kind: string;
            sourceType?: string | null | undefined;
            stakeForStage?: {
                stage: "angel" | "preseed" | "sA" | "sB" | "sC" | "sD" | "sE" | "sF+" | "seed";
                stakeP10: number;
                stakeP50: number;
                stakeP90: number;
            } | null | undefined;
            tail: "CALCULATED" | "MEASURED";
            weight: number;
        }[];
        financialInstrumentType?: "Bond" | "Common Stock" | "Convertible Note" | "Grant" | "Loan" | "Other Debt" | "Other Equity" | "Preferred Stock" | "SAFE" | "Token" | null | undefined;
        fundraiseTransactionId: string;
        fxConverted?: boolean | null | undefined;
        label?: string | null | undefined;
        notEstimatedReason?: string | null | undefined;
        outcome: string;
        stated?: {
            amount: number;
            basis: string;
            currency: string;
            isValuationCap?: boolean | null | undefined;
            postMoneyUsd?: number | null | undefined;
            source?: {
                lastFetchedAt?: string | null | undefined;
                publishedAt?: string | null | undefined;
                recordedAt: string;
                sourceDetail: string;
            } | null | undefined;
        } | null | undefined;
        usesLaterInformation?: boolean | null | undefined;
    }, import("../valuation/mosaic-round.ts").ValuationMosaicRoundSchemaInput, z.core.$ZodTypeInternals<{
        amountBasis?: string | null | undefined;
        amountUsd?: number | null | undefined;
        concordanceScore?: number | null | undefined;
        date?: string | null | undefined;
        datePrecision?: string | null | undefined;
        estimate?: {
            maxBound?: number | null | undefined;
            minBound?: number | null | undefined;
            p1?: number | null | undefined;
            p10: number;
            p25: number;
            p5?: number | null | undefined;
            p50: number;
            p75: number;
            p90: number;
            p95?: number | null | undefined;
            p99?: number | null | undefined;
        } | null | undefined;
        estimateWithoutStated?: {
            maxBound?: number | null | undefined;
            minBound?: number | null | undefined;
            p1?: number | null | undefined;
            p10: number;
            p25: number;
            p5?: number | null | undefined;
            p50: number;
            p75: number;
            p90: number;
            p95?: number | null | undefined;
            p99?: number | null | undefined;
        } | null | undefined;
        evidence: {
            band: {
                maxBound?: number | null | undefined;
                minBound?: number | null | undefined;
                p1?: number | null | undefined;
                p10: number;
                p25: number;
                p5?: number | null | undefined;
                p50: number;
                p75: number;
                p90: number;
                p95?: number | null | undefined;
                p99?: number | null | undefined;
            };
            companyPath?: {
                earlier?: {
                    date: string;
                    fundraiseTransactionId: string;
                    postMoneyUsd: number;
                } | null | undefined;
                later?: {
                    date: string;
                    fundraiseTransactionId: string;
                    postMoneyUsd: number;
                } | null | undefined;
            } | null | undefined;
            dataset: {
                description: string;
                periodEnd: string;
                periodStart: string;
                sampleCount?: number | null | undefined;
            };
            evidenceClass?: string | null | undefined;
            kind: string;
            sourceType?: string | null | undefined;
            stakeForStage?: {
                stage: "angel" | "preseed" | "sA" | "sB" | "sC" | "sD" | "sE" | "sF+" | "seed";
                stakeP10: number;
                stakeP50: number;
                stakeP90: number;
            } | null | undefined;
            tail: "CALCULATED" | "MEASURED";
            weight: number;
        }[];
        financialInstrumentType?: "Bond" | "Common Stock" | "Convertible Note" | "Grant" | "Loan" | "Other Debt" | "Other Equity" | "Preferred Stock" | "SAFE" | "Token" | null | undefined;
        fundraiseTransactionId: string;
        fxConverted?: boolean | null | undefined;
        label?: string | null | undefined;
        notEstimatedReason?: string | null | undefined;
        outcome: string;
        stated?: {
            amount: number;
            basis: string;
            currency: string;
            isValuationCap?: boolean | null | undefined;
            postMoneyUsd?: number | null | undefined;
            source?: {
                lastFetchedAt?: string | null | undefined;
                publishedAt?: string | null | undefined;
                recordedAt: string;
                sourceDetail: string;
            } | null | undefined;
        } | null | undefined;
        usesLaterInformation?: boolean | null | undefined;
    }, import("../valuation/mosaic-round.ts").ValuationMosaicRoundSchemaInput>>>;
    roundHistoryTruncated: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
}, z.core.$strip>;
type EntityValuationMosaicDefinition = z.infer<typeof EntityValuationMosaicSchemaDefinition>;
export interface EntityValuationMosaicSchemaInput extends z.input<typeof EntityValuationMosaicSchemaDefinition> {
}
/**
 * Funding-round valuations and a separate comparison with listed companies.
 *
 * @openapiSchema EntityValuationMosaic
 * @contractShape entity.valuation-mosaic
 * @contractRole canonical
 */
export declare const EntityValuationMosaicSchema: z.ZodType<EntityValuationMosaicDefinition, EntityValuationMosaicSchemaInput>;
export type EntityValuationMosaic = z.infer<typeof EntityValuationMosaicSchema>;
export {};
