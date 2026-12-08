import { z } from "zod/v4";
/**
 * Fundraise and investment filters for entity search
 *
 * @openapiSchema EntityFundraiseFilterCriteria
 * @contractShape entity.fundraise-filter-criteria
 * @contractRole canonical
 */
export declare const EntityFundraiseFilterCriteriaSchema: z.ZodObject<{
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
}, z.core.$strip>;
export interface EntityFundraiseFilterCriteriaSchemaInput extends z.input<typeof EntityFundraiseFilterCriteriaSchema> {
}
export type EntityFundraiseFilterCriteria = z.infer<typeof EntityFundraiseFilterCriteriaSchema>;
