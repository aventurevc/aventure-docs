import { z } from "zod/v4";
declare const EntityComparablesSnapshotSchemaDefinition: z.ZodObject<{
    entry: z.ZodArray<z.ZodType<{
        acquirerEntityId?: string | null | undefined;
        acquirerName?: string | null | undefined;
        acquirerSlug?: string | null | undefined;
        annualRevenueUsd?: number | null | undefined;
        calculatedStage?: string | null | undefined;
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
        latestValuationUsd?: number | null | undefined;
        logoUrl?: string | null | undefined;
        marketCapitalizationUsd?: number | null | undefined;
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
        annualRevenueUsd?: number | null | undefined;
        calculatedStage?: string | null | undefined;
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
        latestValuationUsd?: number | null | undefined;
        logoUrl?: string | null | undefined;
        marketCapitalizationUsd?: number | null | undefined;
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
