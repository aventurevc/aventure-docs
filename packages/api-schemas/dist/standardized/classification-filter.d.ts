import { z } from "zod/v4";
declare const StandardizedClassificationFilterSchemaDefinition: z.ZodObject<{
    category: z.ZodString;
    code: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    codeText: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    edition: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    hasEdition: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
}, z.core.$strip>;
type StandardizedClassificationFilterDefinition = z.infer<typeof StandardizedClassificationFilterSchemaDefinition>;
export interface StandardizedClassificationFilterSchemaInput extends z.input<typeof StandardizedClassificationFilterSchemaDefinition> {
}
/**
 * Exact standardized reference tuple. All supplied fields match one reference; no edition filter means any edition, hasEdition=false selects unknown edition.
 *
 * @openapiSchema StandardizedClassificationFilter
 * @contractShape standardized.classification-filter
 * @contractRole canonical
 */
export declare const StandardizedClassificationFilterSchema: z.ZodType<StandardizedClassificationFilterDefinition, StandardizedClassificationFilterSchemaInput>;
export type StandardizedClassificationFilter = z.infer<typeof StandardizedClassificationFilterSchema>;
export {};
