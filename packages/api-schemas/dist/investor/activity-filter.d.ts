import { z } from "zod/v4";
/**
 * Aggregate investor activity filters from distinct fundraise deals and USD amounts.
 *
 * @openapiSchema InvestorActivityFilter
 * @contractShape investor.activity-filter
 * @contractRole canonical
 */
export declare const InvestorActivityFilterSchema: z.ZodObject<{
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
}, z.core.$strip>;
export interface InvestorActivityFilterSchemaInput extends z.input<typeof InvestorActivityFilterSchema> {
}
export type InvestorActivityFilter = z.infer<typeof InvestorActivityFilterSchema>;
