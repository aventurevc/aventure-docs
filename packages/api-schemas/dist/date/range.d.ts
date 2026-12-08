import { z } from "zod/v4";
/**
 * ISO-8601 timestamp range for temporal filters.
 *
 * @openapiSchema DateRange
 * @contractShape date.range
 * @contractRole canonical
 */
export declare const DateRangeSchema: z.ZodObject<{
    max: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    min: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
}, z.core.$strip>;
export interface DateRangeSchemaInput extends z.input<typeof DateRangeSchema> {
}
export type DateRange = z.infer<typeof DateRangeSchema>;
