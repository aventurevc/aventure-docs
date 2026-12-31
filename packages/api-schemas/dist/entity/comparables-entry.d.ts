import { z } from "zod/v4";
declare const EntityComparablesEntrySchemaDefinition: z.ZodObject<{
    acquirerEntityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    acquirerName: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    acquirerSlug: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    annualRevenueBasis: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        ANNUALIZED_REVENUE: "ANNUALIZED_REVENUE";
        ANNUAL_RECURRING_REVENUE: "ANNUAL_RECURRING_REVENUE";
    }>>>;
    annualRevenueDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    annualRevenueKind: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        ESTIMATED: "ESTIMATED";
        STATED: "STATED";
    }>>>;
    annualRevenueUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    calculatedStage: z.ZodOptional<z.ZodNullable<z.ZodString>>;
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
    ebitdaMargin: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    employeeCount: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    enterpriseValueUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    entityId: z.ZodUUID;
    evToEbitda: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    evToRevenue: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    exchange: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    exitDate: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    exitValueUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    grossMargin: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    latestValuationBasis: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        postMoney: "postMoney";
        preMoney: "preMoney";
        reported: "reported";
    }>>>;
    latestValuationDate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    latestValuationSource: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        fundraiseRound: "fundraiseRound";
        researchDetail: "researchDetail";
    }>, z.ZodString]> & {
        enum: {
            fundraiseRound: "fundraiseRound";
            researchDetail: "researchDetail";
        };
    }>>;
    latestValuationUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    logoUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    marketCapitalizationUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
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
    mostRecentRoundAmountUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    mostRecentRoundDate: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    nameBrand: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    operatingStatus: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    revenueGrowthEstimate: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    roundCount: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    ruleOf40: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    slug: z.ZodString;
    ticker: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    totalRaisedUsd: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    typeOwnership: z.ZodArray<z.ZodString>;
    typeRecord: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    websiteUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    yearFounded: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
}, z.core.$strip>;
type EntityComparablesEntryDefinition = z.infer<typeof EntityComparablesEntrySchemaDefinition>;
export interface EntityComparablesEntrySchemaInput extends z.input<typeof EntityComparablesEntrySchemaDefinition> {
}
/**
 * Comparable company entry containing public core metadata, fundraise rollup, canonical current valuation, latest completed exit, and financial multiples.
 *
 * @openapiSchema EntityComparablesEntry
 * @contractShape entity.comparables-entry
 * @contractRole canonical
 */
export declare const EntityComparablesEntrySchema: z.ZodType<EntityComparablesEntryDefinition, EntityComparablesEntrySchemaInput>;
export type EntityComparablesEntry = z.infer<typeof EntityComparablesEntrySchema>;
export {};
