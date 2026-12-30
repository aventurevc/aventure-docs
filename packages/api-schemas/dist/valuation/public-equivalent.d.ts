import { z } from "zod/v4";
/**
 * What the company's revenue would be worth at listed companies' current prices.
 *
 * @openapiSchema ValuationPublicEquivalent
 * @contractShape valuation.public-equivalent
 * @contractRole canonical
 */
export declare const ValuationPublicEquivalentSchema: z.ZodObject<{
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
    }, import("./dataset.ts").ValuationDatasetSchemaInput, z.core.$ZodTypeInternals<{
        description: string;
        periodEnd: string;
        periodStart: string;
        sampleCount?: number | null | undefined;
    }, import("./dataset.ts").ValuationDatasetSchemaInput>>;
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
    }, import("./public-peer.ts").ValuationPublicPeerSchemaInput, z.core.$ZodTypeInternals<{
        entityId: string;
        impliedEquityValueUsd?: number | null | undefined;
        marketValueToRevenue: number;
        name: string;
        priceDate: string;
        revenueGrowthPct?: number | null | undefined;
        slug: string;
        ticker: string;
    }, import("./public-peer.ts").ValuationPublicPeerSchemaInput>>>;
    priceDate: z.ZodISODate;
    revenue: z.ZodType<{
        amountUsd: number;
        kind: "ESTIMATED" | "STATED";
        periodEnd: string;
    }, import("./comparison-revenue.ts").ValuationComparisonRevenueSchemaInput, z.core.$ZodTypeInternals<{
        amountUsd: number;
        kind: "ESTIMATED" | "STATED";
        periodEnd: string;
    }, import("./comparison-revenue.ts").ValuationComparisonRevenueSchemaInput>>;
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
}, z.core.$strip>;
export interface ValuationPublicEquivalentSchemaInput extends z.input<typeof ValuationPublicEquivalentSchema> {
}
export type ValuationPublicEquivalent = z.infer<typeof ValuationPublicEquivalentSchema>;
