import { z } from "zod/v4";
/**
 * The observations behind the evidence and the period they cover.
 *
 * @openapiSchema ValuationDataset
 * @contractShape valuation.dataset
 * @contractRole canonical
 */
export declare const ValuationDatasetSchema: z.ZodObject<{
    description: z.ZodString;
    periodEnd: z.ZodString;
    periodStart: z.ZodString;
    sampleCount: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
}, z.core.$strip>;
export interface ValuationDatasetSchemaInput extends z.input<typeof ValuationDatasetSchema> {
}
export type ValuationDataset = z.infer<typeof ValuationDatasetSchema>;
