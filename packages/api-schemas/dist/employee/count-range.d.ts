import { z } from "zod/v4";
declare const EmployeeCountRangeSchemaDefinition: z.ZodObject<{
    matchMode: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        containment: "containment";
        numeric: "numeric";
        overlap: "overlap";
    }>, z.ZodString]> & {
        enum: {
            containment: "containment";
            numeric: "numeric";
            overlap: "overlap";
        };
    }>>;
    max: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    min: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
}, z.core.$strip>;
type EmployeeCountRangeDefinition = z.infer<typeof EmployeeCountRangeSchemaDefinition>;
export interface EmployeeCountRangeSchemaInput extends z.input<typeof EmployeeCountRangeSchemaDefinition> {
}
/**
 * Inclusive range applied to one current workforce observation.
 *
 * @openapiSchema EmployeeCountRange
 * @contractShape employee.count-range
 * @contractRole canonical
 */
export declare const EmployeeCountRangeSchema: z.ZodType<EmployeeCountRangeDefinition, EmployeeCountRangeSchemaInput>;
export type EmployeeCountRange = z.infer<typeof EmployeeCountRangeSchema>;
export {};
