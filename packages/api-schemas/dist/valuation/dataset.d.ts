import { z } from "zod/v4";
declare const ValuationDatasetSchemaDefinition: z.ZodObject<{
    description: z.ZodString;
    periodEnd: z.ZodString;
    periodStart: z.ZodString;
    sampleCount: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
}, z.core.$strip>;
type ValuationDatasetDefinition = z.infer<typeof ValuationDatasetSchemaDefinition>;
export interface ValuationDatasetSchemaInput extends z.input<typeof ValuationDatasetSchemaDefinition> {
}
/**
 * The observations behind the evidence and the period they cover.
 *
 * @openapiSchema ValuationDataset
 * @contractShape valuation.dataset
 * @contractRole canonical
 */
export declare const ValuationDatasetSchema: z.ZodType<ValuationDatasetDefinition, ValuationDatasetSchemaInput>;
export type ValuationDataset = z.infer<typeof ValuationDatasetSchema>;
export {};
