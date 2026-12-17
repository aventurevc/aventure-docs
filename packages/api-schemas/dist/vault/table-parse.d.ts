import { z } from "zod/v4";
declare const VaultTableParseSchemaDefinition: z.ZodObject<{
    attachmentId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    documentId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    inlineFile: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        contentBase64: z.ZodString;
        filename: z.ZodString;
        mediaType: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
type VaultTableParseDefinition = z.infer<typeof VaultTableParseSchemaDefinition>;
export interface VaultTableParseSchemaInput extends z.input<typeof VaultTableParseSchemaDefinition> {
}
/**
 * @openapiSchema VaultTableParseInput
 * @contractShape vault.table-parse
 * @contractRole canonical
 */
export declare const VaultTableParseSchema: z.ZodType<VaultTableParseDefinition, VaultTableParseSchemaInput>;
export type VaultTableParse = z.infer<typeof VaultTableParseSchema>;
export {};
