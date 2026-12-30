import { z } from "zod/v4";
/**
 * Valuation or multiple percentiles. The outer percentiles require enough observations. minBound and maxBound hold algebraic feasibility bounds distinct from empirical percentiles.
 *
 * @openapiSchema ValuationBand
 * @contractShape valuation.band
 * @contractRole canonical
 */
export declare const ValuationBandSchema: z.ZodObject<{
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
export interface ValuationBandSchemaInput extends z.input<typeof ValuationBandSchema> {
}
export type ValuationBand = z.infer<typeof ValuationBandSchema>;
