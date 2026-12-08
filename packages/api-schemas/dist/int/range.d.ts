import { z } from "zod/v4";
declare const IntRangeSchemaDefinition: z.ZodObject<{
    max: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    min: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
}, z.core.$strip>;
type IntRangeDefinition = z.infer<typeof IntRangeSchemaDefinition>;
export interface IntRangeSchemaInput extends z.input<typeof IntRangeSchemaDefinition> {
}
/**
 * Integer range for count-based filter criteria
 *
 * @openapiSchema IntRange
 * @contractShape int.range
 * @contractRole canonical
 */
export declare const IntRangeSchema: z.ZodType<IntRangeDefinition, IntRangeSchemaInput>;
export type IntRange = z.infer<typeof IntRangeSchema>;
export {};
