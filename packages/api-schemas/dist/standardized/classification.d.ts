import { z } from "zod/v4";
declare const StandardizedClassificationSchemaDefinition: z.ZodObject<{
    category: z.ZodString;
    classificationId: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    code: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    codeText: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    createdAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    edition: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    id: z.ZodInt;
    isCurrent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    isPrimary: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    level: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    name: z.ZodString;
    registry: z.ZodUnion<readonly [z.ZodEnum<{
        editorial: "editorial";
        standardized: "standardized";
    }>, z.ZodString]> & {
        enum: {
            editorial: "editorial";
            standardized: "standardized";
        };
    };
    updatedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
}, z.core.$strip>;
type StandardizedClassificationDefinition = z.infer<typeof StandardizedClassificationSchemaDefinition>;
export interface StandardizedClassificationSchemaInput extends z.input<typeof StandardizedClassificationSchemaDefinition> {
}
/**
 * Industry or ownership classification from a standard taxonomy such as NAICS, SIC, or ISIC, with its category, code, and hierarchy level.
 *
 * @openapiSchema StandardizedClassification
 * @contractShape standardized.classification
 * @contractRole canonical
 */
export declare const StandardizedClassificationSchema: z.ZodType<StandardizedClassificationDefinition, StandardizedClassificationSchemaInput>;
export type StandardizedClassification = z.infer<typeof StandardizedClassificationSchema>;
export {};
