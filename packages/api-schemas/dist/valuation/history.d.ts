import { z } from "zod/v4";
/**
 * A company's value over time: the values on record, the line and likely range between them, its stock market value, and the story told by those figures.
 *
 * @openapiSchema ValuationHistory
 * @contractShape valuation.history
 * @contractRole canonical
 */
export declare const ValuationHistorySchema: z.ZodObject<{
    chapter: z.ZodArray<z.ZodType<{
        detail: string;
        from: string;
        headline: string;
        kind: string;
        title: string;
        to: string;
    }, import("./chapter.ts").ValuationChapterSchemaInput, z.core.$ZodTypeInternals<{
        detail: string;
        from: string;
        headline: string;
        kind: string;
        title: string;
        to: string;
    }, import("./chapter.ts").ValuationChapterSchemaInput>>>;
    link: z.ZodArray<z.ZodType<{
        annualGrowthPct?: number | null | undefined;
        method: string;
        sample: {
            date: string;
            highUsd: number;
            lowUsd: number;
            valueUsd: number;
        }[];
    }, import("./history-link.ts").ValuationHistoryLinkSchemaInput, z.core.$ZodTypeInternals<{
        annualGrowthPct?: number | null | undefined;
        method: string;
        sample: {
            date: string;
            highUsd: number;
            lowUsd: number;
            valueUsd: number;
        }[];
    }, import("./history-link.ts").ValuationHistoryLinkSchemaInput>>>;
    market: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        close: z.ZodArray<z.ZodType<{
            date: string;
            priceUsd: number;
            valueText: string;
            valueUsd: number;
        }, import("./market-close.ts").ValuationMarketCloseSchemaInput, z.core.$ZodTypeInternals<{
            date: string;
            priceUsd: number;
            valueText: string;
            valueUsd: number;
        }, import("./market-close.ts").ValuationMarketCloseSchemaInput>>>;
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
    }, import("./history-point.ts").ValuationHistoryPointSchemaInput, z.core.$ZodTypeInternals<{
        date: string;
        fundraiseTransactionId?: string | null | undefined;
        highUsd?: number | null | undefined;
        kind: string;
        lowUsd?: number | null | undefined;
        plotDate: string;
        secondarySale?: boolean | null | undefined;
        valueText: string;
        valueUsd: number;
    }, import("./history-point.ts").ValuationHistoryPointSchemaInput>>>;
}, z.core.$strip>;
export interface ValuationHistorySchemaInput extends z.input<typeof ValuationHistorySchema> {
}
export type ValuationHistory = z.infer<typeof ValuationHistorySchema>;
