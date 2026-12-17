import { z } from "zod/v4";
declare const VaultTableParsedChunkSchemaDefinition: z.ZodObject<{
    content: z.ZodString;
    pageNumber: z.ZodInt;
    sectionLabel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type VaultTableParsedChunkDefinition = z.infer<typeof VaultTableParsedChunkSchemaDefinition>;
export interface VaultTableParsedChunkSchemaInput extends z.input<typeof VaultTableParsedChunkSchemaDefinition> {
}
/**
 * @openapiSchema VaultTableParsedChunk
 * @contractShape vault.table-parsed-chunk
 * @contractRole canonical
 */
export declare const VaultTableParsedChunkSchema: z.ZodType<VaultTableParsedChunkDefinition, VaultTableParsedChunkSchemaInput>;
export type VaultTableParsedChunk = z.infer<typeof VaultTableParsedChunkSchema>;
export {};
