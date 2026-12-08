import { z } from "zod/v4";
/**
 * Peer-group distribution summary across valued peers (and subject when it holds a daily quote).
 *
 * @openapiSchema EntityPeerMetricSummary
 * @contractShape entity.peer-metric-summary
 * @contractRole canonical
 */
export declare const EntityPeerMetricSummarySchema: z.ZodObject<{
    max: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    mean: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    median: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    min: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    sampleCount: z.ZodInt;
}, z.core.$strip>;
export interface EntityPeerMetricSummarySchemaInput extends z.input<typeof EntityPeerMetricSummarySchema> {
}
export type EntityPeerMetricSummary = z.infer<typeof EntityPeerMetricSummarySchema>;
