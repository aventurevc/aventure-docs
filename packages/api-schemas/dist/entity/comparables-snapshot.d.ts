import { z } from "zod/v4";
declare const EntityComparablesSnapshotSchemaDefinition: z.ZodObject<{
    entry: z.ZodArray<z.ZodType<{
        acquirerEntityId?: string | null | undefined;
        acquirerName?: string | null | undefined;
        acquirerSlug?: string | null | undefined;
        annualRevenueBasis?: "ANNUALIZED_REVENUE" | "ANNUAL_RECURRING_REVENUE" | null | undefined;
        annualRevenueDate?: string | null | undefined;
        annualRevenueKind?: "ESTIMATED" | "STATED" | null | undefined;
        annualRevenueUsd?: number | null | undefined;
        calculatedStage?: string | null | undefined;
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
        ebitdaMargin?: number | null | undefined;
        employeeCount?: number | null | undefined;
        enterpriseValueUsd?: number | null | undefined;
        entityId: string;
        evToEbitda?: number | null | undefined;
        evToRevenue?: number | null | undefined;
        exchange?: string | null | undefined;
        exitDate?: string | null | undefined;
        exitValueUsd?: number | null | undefined;
        grossMargin?: number | null | undefined;
        latestValuationBasis?: "postMoney" | "preMoney" | "reported" | null | undefined;
        latestValuationDate?: string | null | undefined;
        latestValuationSource?: string | null | undefined;
        latestValuationUsd?: number | null | undefined;
        logoUrl?: string | null | undefined;
        marketCapitalizationUsd?: number | null | undefined;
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
        mostRecentRoundAmountUsd?: number | null | undefined;
        mostRecentRoundDate?: string | null | undefined;
        nameBrand?: string | null | undefined;
        operatingStatus?: string | null | undefined;
        revenueGrowthEstimate?: number | null | undefined;
        roundCount?: number | null | undefined;
        ruleOf40?: number | null | undefined;
        slug: string;
        ticker?: string | null | undefined;
        totalRaisedUsd?: number | null | undefined;
        typeOwnership: string[];
        typeRecord?: string | null | undefined;
        websiteUrl?: string | null | undefined;
        yearFounded?: number | null | undefined;
    }, import("./comparables-entry.ts").EntityComparablesEntrySchemaInput, z.core.$ZodTypeInternals<{
        acquirerEntityId?: string | null | undefined;
        acquirerName?: string | null | undefined;
        acquirerSlug?: string | null | undefined;
        annualRevenueBasis?: "ANNUALIZED_REVENUE" | "ANNUAL_RECURRING_REVENUE" | null | undefined;
        annualRevenueDate?: string | null | undefined;
        annualRevenueKind?: "ESTIMATED" | "STATED" | null | undefined;
        annualRevenueUsd?: number | null | undefined;
        calculatedStage?: string | null | undefined;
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
        ebitdaMargin?: number | null | undefined;
        employeeCount?: number | null | undefined;
        enterpriseValueUsd?: number | null | undefined;
        entityId: string;
        evToEbitda?: number | null | undefined;
        evToRevenue?: number | null | undefined;
        exchange?: string | null | undefined;
        exitDate?: string | null | undefined;
        exitValueUsd?: number | null | undefined;
        grossMargin?: number | null | undefined;
        latestValuationBasis?: "postMoney" | "preMoney" | "reported" | null | undefined;
        latestValuationDate?: string | null | undefined;
        latestValuationSource?: string | null | undefined;
        latestValuationUsd?: number | null | undefined;
        logoUrl?: string | null | undefined;
        marketCapitalizationUsd?: number | null | undefined;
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
        mostRecentRoundAmountUsd?: number | null | undefined;
        mostRecentRoundDate?: string | null | undefined;
        nameBrand?: string | null | undefined;
        operatingStatus?: string | null | undefined;
        revenueGrowthEstimate?: number | null | undefined;
        roundCount?: number | null | undefined;
        ruleOf40?: number | null | undefined;
        slug: string;
        ticker?: string | null | undefined;
        totalRaisedUsd?: number | null | undefined;
        typeOwnership: string[];
        typeRecord?: string | null | undefined;
        websiteUrl?: string | null | undefined;
        yearFounded?: number | null | undefined;
    }, import("./comparables-entry.ts").EntityComparablesEntrySchemaInput>>>;
    precedentExit: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        exit: z.ZodArray<z.ZodType<{
            amount?: number | null | undefined;
            amountUsd?: number | null | undefined;
            currency?: string | null | undefined;
            entityId: string;
            exitDate: string;
            exitId: string;
            exitType: "ACQUIRED" | "IPO";
            publicSource: {
                lastFetchedAt?: string | null | undefined;
                publishedAt?: string | null | undefined;
                recordedAt: string;
                sourceDetail: string;
            };
        }, import("./precedent-exit.ts").EntityPrecedentExitSchemaInput, z.core.$ZodTypeInternals<{
            amount?: number | null | undefined;
            amountUsd?: number | null | undefined;
            currency?: string | null | undefined;
            entityId: string;
            exitDate: string;
            exitId: string;
            exitType: "ACQUIRED" | "IPO";
            publicSource: {
                lastFetchedAt?: string | null | undefined;
                publishedAt?: string | null | undefined;
                recordedAt: string;
                sourceDetail: string;
            };
        }, import("./precedent-exit.ts").EntityPrecedentExitSchemaInput>>>;
        partial: z.ZodBoolean;
    }, z.core.$strip>>>;
}, z.core.$strip>;
type EntityComparablesSnapshotDefinition = z.infer<typeof EntityComparablesSnapshotSchemaDefinition>;
export interface EntityComparablesSnapshotSchemaInput extends z.input<typeof EntityComparablesSnapshotSchemaDefinition> {
}
/**
 * Batch comparables and valuation snapshot returning visible requested entities in deduplicated request order.
 *
 * @openapiSchema EntityComparablesSnapshot
 * @contractShape entity.comparables-snapshot
 * @contractRole canonical
 */
export declare const EntityComparablesSnapshotSchema: z.ZodType<EntityComparablesSnapshotDefinition, EntityComparablesSnapshotSchemaInput>;
export type EntityComparablesSnapshot = z.infer<typeof EntityComparablesSnapshotSchema>;
export {};
