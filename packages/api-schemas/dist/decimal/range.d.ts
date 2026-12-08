import { z } from "zod/v4";
declare const DecimalRangeSchemaDefinition: z.ZodObject<{
    max: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    min: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
type DecimalRangeDefinition = z.infer<typeof DecimalRangeSchemaDefinition>;
export interface DecimalRangeSchemaInput extends z.input<typeof DecimalRangeSchemaDefinition> {
}
/**
 * Decimal range for monetary and numeric filter criteria
 *
 * @openapiSchema DecimalRange
 * @contractShape decimal.range
 * @contractRole canonical
 */
export declare const DecimalRangeSchema: z.ZodType<DecimalRangeDefinition, DecimalRangeSchemaInput>;
export type DecimalRange = z.infer<typeof DecimalRangeSchema>;
export {};
