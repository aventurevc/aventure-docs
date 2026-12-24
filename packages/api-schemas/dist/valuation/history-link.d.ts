import { z } from "zod/v4";
declare const ValuationHistoryLinkSchemaDefinition: z.ZodObject<{
    annualGrowthPct: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    method: z.ZodUnion<readonly [z.ZodEnum<{
        STEADY_GROWTH: "STEADY_GROWTH";
    }>, z.ZodString]> & {
        enum: {
            STEADY_GROWTH: "STEADY_GROWTH";
        };
    };
    sample: z.ZodArray<z.ZodType<{
        date: string;
        highUsd: number;
        lowUsd: number;
        valueUsd: number;
    }, import("./history-sample.ts").ValuationHistorySampleSchemaInput, z.core.$ZodTypeInternals<{
        date: string;
        highUsd: number;
        lowUsd: number;
        valueUsd: number;
    }, import("./history-sample.ts").ValuationHistorySampleSchemaInput>>>;
}, z.core.$strip>;
type ValuationHistoryLinkDefinition = z.infer<typeof ValuationHistoryLinkSchemaDefinition>;
export interface ValuationHistoryLinkSchemaInput extends z.input<typeof ValuationHistoryLinkSchemaDefinition> {
}
/**
 * What the company was probably worth between two neighboring points. It is worked out afterwards from both values, so nobody paid these prices.
 *
 * @openapiSchema ValuationHistoryLink
 * @contractShape valuation.history-link
 * @contractRole canonical
 */
export declare const ValuationHistoryLinkSchema: z.ZodType<ValuationHistoryLinkDefinition, ValuationHistoryLinkSchemaInput>;
export type ValuationHistoryLink = z.infer<typeof ValuationHistoryLinkSchema>;
export {};
