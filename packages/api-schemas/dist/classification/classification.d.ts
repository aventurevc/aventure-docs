import { z } from "zod/v4";
declare const ClassificationSchemaDefinition: z.ZodObject<{
    isCurrent: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    isPrimary: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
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
}, z.core.$strip>;
type ClassificationDefinition = z.infer<typeof ClassificationSchemaDefinition>;
export interface ClassificationSchemaInput extends z.input<typeof ClassificationSchemaDefinition> {
}
/**
 * @openapiSchema Classification
 * @contractShape classification.classification
 * @contractRole canonical
 */
export declare const ClassificationSchema: z.ZodType<ClassificationDefinition, ClassificationSchemaInput>;
export type Classification = z.infer<typeof ClassificationSchema>;
export {};
