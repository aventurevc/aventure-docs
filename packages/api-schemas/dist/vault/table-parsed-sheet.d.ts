import { z } from "zod/v4";
declare const VaultTableParsedSheetSchemaDefinition: z.ZodObject<{
    header: z.ZodArray<z.ZodString>;
    name: z.ZodString;
    row: z.ZodArray<z.ZodArray<z.ZodString>>;
    truncated: z.ZodBoolean;
}, z.core.$strip>;
type VaultTableParsedSheetDefinition = z.infer<typeof VaultTableParsedSheetSchemaDefinition>;
export interface VaultTableParsedSheetSchemaInput extends z.input<typeof VaultTableParsedSheetSchemaDefinition> {
}
/**
 * @openapiSchema VaultTableParsedSheet
 * @contractShape vault.table-parsed-sheet
 * @contractRole canonical
 */
export declare const VaultTableParsedSheetSchema: z.ZodType<VaultTableParsedSheetDefinition, VaultTableParsedSheetSchemaInput>;
export type VaultTableParsedSheet = z.infer<typeof VaultTableParsedSheetSchema>;
export {};
