import { z } from "zod/v4";
declare const VaultTableExtractionFieldSchemaDefinition: z.ZodObject<{
    columnKey: z.ZodString;
    confidence: z.ZodUnion<readonly [z.ZodEnum<{
        HIGH: "HIGH";
        LOW: "LOW";
        MEDIUM: "MEDIUM";
    }>, z.ZodString]> & {
        enum: {
            HIGH: "HIGH";
            LOW: "LOW";
            MEDIUM: "MEDIUM";
        };
    };
    sourceExcerpt: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    specialOption: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    value: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type VaultTableExtractionFieldDefinition = z.infer<typeof VaultTableExtractionFieldSchemaDefinition>;
export interface VaultTableExtractionFieldSchemaInput extends z.input<typeof VaultTableExtractionFieldSchemaDefinition> {
}
/**
 * @openapiSchema VaultTableExtractionField
 * @contractShape vault.table-extraction-field
 * @contractRole canonical
 */
export declare const VaultTableExtractionFieldSchema: z.ZodType<VaultTableExtractionFieldDefinition, VaultTableExtractionFieldSchemaInput>;
export type VaultTableExtractionField = z.infer<typeof VaultTableExtractionFieldSchema>;
export {};
