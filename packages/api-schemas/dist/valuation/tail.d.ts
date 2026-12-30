import { z } from "zod/v4";
/**
 * Whether valuation evidence is measured or calculated.
 *
 * @openapiSchema ValuationTail
 * @contractShape valuation.tail
 * @contractRole canonical
 */
export declare const ValuationTailSchema: z.ZodEnum<{
    CALCULATED: "CALCULATED";
    MEASURED: "MEASURED";
}>;
export type ValuationTail = z.infer<typeof ValuationTailSchema>;
