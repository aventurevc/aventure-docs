import { z } from "zod/v4";
declare const VaultTableParsedColumnMatchSchemaDefinition: z.ZodObject<{
    columnKey: z.ZodString;
    matchedHeader: z.ZodString;
    normalizedCell: z.ZodType<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("./table-cell-value.ts").VaultTableCellValueSchemaInput, z.core.$ZodTypeInternals<{
        specialOption?: string | null | undefined;
        value?: string | null | undefined;
    }, import("./table-cell-value.ts").VaultTableCellValueSchemaInput>>;
    rawValue: z.ZodString;
}, z.core.$strip>;
type VaultTableParsedColumnMatchDefinition = z.infer<typeof VaultTableParsedColumnMatchSchemaDefinition>;
export interface VaultTableParsedColumnMatchSchemaInput extends z.input<typeof VaultTableParsedColumnMatchSchemaDefinition> {
}
/**
 * @openapiSchema VaultTableParsedColumnMatch
 * @contractShape vault.table-parsed-column-match
 * @contractRole canonical
 */
export declare const VaultTableParsedColumnMatchSchema: z.ZodType<VaultTableParsedColumnMatchDefinition, VaultTableParsedColumnMatchSchemaInput>;
export type VaultTableParsedColumnMatch = z.infer<typeof VaultTableParsedColumnMatchSchema>;
export {};
