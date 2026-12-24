import { z } from "zod/v4";
declare const ValuationHistorySampleSchemaDefinition: z.ZodObject<{
    date: z.ZodISODate;
    highUsd: z.ZodNumber;
    lowUsd: z.ZodNumber;
    valueUsd: z.ZodNumber;
}, z.core.$strip>;
type ValuationHistorySampleDefinition = z.infer<typeof ValuationHistorySampleSchemaDefinition>;
export interface ValuationHistorySampleSchemaInput extends z.input<typeof ValuationHistorySampleSchemaDefinition> {
}
/**
 * A filled-in value and its likely range on one day.
 *
 * @openapiSchema ValuationHistorySample
 * @contractShape valuation.history-sample
 * @contractRole canonical
 */
export declare const ValuationHistorySampleSchema: z.ZodType<ValuationHistorySampleDefinition, ValuationHistorySampleSchemaInput>;
export type ValuationHistorySample = z.infer<typeof ValuationHistorySampleSchema>;
export {};
