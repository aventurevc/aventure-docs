import { z } from "zod/v4";
declare const ChartBucketSchemaDefinition: z.ZodObject<{
    amount: z.ZodNumber;
    end: z.ZodNumber;
    start: z.ZodNumber;
}, z.core.$strip>;
type ChartBucketDefinition = z.infer<typeof ChartBucketSchemaDefinition>;
export interface ChartBucketSchemaInput extends z.input<typeof ChartBucketSchemaDefinition> {
}
/**
 * Typed bucket for range histogram charts
 *
 * @openapiSchema ChartBucket
 * @contractShape chart.bucket
 * @contractRole canonical
 */
export declare const ChartBucketSchema: z.ZodType<ChartBucketDefinition, ChartBucketSchemaInput>;
export type ChartBucket = z.infer<typeof ChartBucketSchema>;
export {};
