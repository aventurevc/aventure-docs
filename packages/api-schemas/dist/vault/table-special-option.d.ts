import { z } from "zod/v4";
/**
 * @openapiSchema VaultTableSpecialOption
 * @contractShape vault.table-special-option
 * @contractRole canonical
 */
export declare const VaultTableSpecialOptionSchema: z.ZodObject<{
    clearsNumeric: z.ZodBoolean;
    key: z.ZodString;
    label: z.ZodString;
}, z.core.$strip>;
export interface VaultTableSpecialOptionSchemaInput extends z.input<typeof VaultTableSpecialOptionSchema> {
}
export type VaultTableSpecialOption = z.infer<typeof VaultTableSpecialOptionSchema>;
