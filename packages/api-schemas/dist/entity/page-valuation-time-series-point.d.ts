import { z } from "zod/v4";
declare const PageEntityValuationTimeSeriesPointSchemaDefinition: z.ZodObject<{
    content: z.ZodOptional<z.ZodArray<z.ZodType<{
        amountRaised?: number | null | undefined;
        asOfDate: string;
        confidence: "high" | "low" | "medium";
        currency: string;
        decimalValue?: string | null | undefined;
        declaredBasis: "postMoney" | "preMoney" | "reported";
        derivation: string;
        detailId?: number | null | undefined;
        label?: string | null | undefined;
        measurementBasis?: string | null | undefined;
        reportingScope?: string | null | undefined;
        source: string;
        sourceRef: string;
        valuationPostMoney?: number | null | undefined;
        valuationPreMoney?: number | null | undefined;
    }, import("./valuation-time-series-point.ts").EntityValuationTimeSeriesPointSchemaInput, z.core.$ZodTypeInternals<{
        amountRaised?: number | null | undefined;
        asOfDate: string;
        confidence: "high" | "low" | "medium";
        currency: string;
        decimalValue?: string | null | undefined;
        declaredBasis: "postMoney" | "preMoney" | "reported";
        derivation: string;
        detailId?: number | null | undefined;
        label?: string | null | undefined;
        measurementBasis?: string | null | undefined;
        reportingScope?: string | null | undefined;
        source: string;
        sourceRef: string;
        valuationPostMoney?: number | null | undefined;
        valuationPreMoney?: number | null | undefined;
    }, import("./valuation-time-series-point.ts").EntityValuationTimeSeriesPointSchemaInput>>>>;
    empty: z.ZodOptional<z.ZodBoolean>;
    first: z.ZodOptional<z.ZodBoolean>;
    last: z.ZodOptional<z.ZodBoolean>;
    number: z.ZodOptional<z.ZodInt>;
    numberOfElements: z.ZodOptional<z.ZodInt>;
    pageable: z.ZodOptional<z.ZodObject<{
        offset: z.ZodOptional<z.ZodNumber>;
        paged: z.ZodOptional<z.ZodBoolean>;
        pageNumber: z.ZodOptional<z.ZodInt>;
        pageSize: z.ZodOptional<z.ZodInt>;
        sort: z.ZodOptional<z.ZodObject<{
            empty: z.ZodOptional<z.ZodBoolean>;
            sorted: z.ZodOptional<z.ZodBoolean>;
            unsorted: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        unpaged: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    size: z.ZodOptional<z.ZodInt>;
    sort: z.ZodOptional<z.ZodObject<{
        empty: z.ZodOptional<z.ZodBoolean>;
        sorted: z.ZodOptional<z.ZodBoolean>;
        unsorted: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    totalElements: z.ZodOptional<z.ZodNumber>;
    totalPages: z.ZodOptional<z.ZodInt>;
}, z.core.$strip>;
type PageEntityValuationTimeSeriesPointDefinition = z.infer<typeof PageEntityValuationTimeSeriesPointSchemaDefinition>;
export interface PageEntityValuationTimeSeriesPointSchemaInput extends z.input<typeof PageEntityValuationTimeSeriesPointSchemaDefinition> {
}
/**
 * @openapiSchema PageEntityValuationTimeSeriesPoint
 * @contractShape entity.page-valuation-time-series-point
 * @contractRole canonical
 * @ownerModule entity/page-valuation-time-series-point.ts
 */
export declare const PageEntityValuationTimeSeriesPointSchema: z.ZodType<PageEntityValuationTimeSeriesPointDefinition, PageEntityValuationTimeSeriesPointSchemaInput>;
export type PageEntityValuationTimeSeriesPoint = z.infer<typeof PageEntityValuationTimeSeriesPointSchema>;
export {};
