import { z } from "zod/v4";
/**
 * @openapiSchema ValuationTail
 * @contractShape valuation.tail
 * @contractRole canonical
 */
export declare const ValuationTailSchema: z.ZodUnion<readonly [z.ZodEnum<{
    CALCULATED: "CALCULATED";
    MEASURED: "MEASURED";
}>, z.ZodString]> & {
    enum: {
        CALCULATED: "CALCULATED";
        MEASURED: "MEASURED";
    };
};
export type ValuationTail = z.infer<typeof ValuationTailSchema>;
