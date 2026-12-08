import { z } from "zod/v4";
declare const VaultTableCellValueSchemaDefinition: z.ZodObject<{
    specialOption: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    value: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type VaultTableCellValueDefinition = z.infer<typeof VaultTableCellValueSchemaDefinition>;
export interface VaultTableCellValueSchemaInput extends z.input<typeof VaultTableCellValueSchemaDefinition> {
}
/**
 * @openapiSchema VaultTableCellValue
 * @contractShape vault.table-cell-value
 * @contractRole canonical
 */
export declare const VaultTableCellValueSchema: z.ZodType<VaultTableCellValueDefinition, VaultTableCellValueSchemaInput>;
export type VaultTableCellValue = z.infer<typeof VaultTableCellValueSchema>;
export {};
