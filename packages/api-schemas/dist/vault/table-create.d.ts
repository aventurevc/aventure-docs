import { z } from "zod/v4";
declare const VaultTableCreateSchemaDefinition: z.ZodObject<{
    column: z.ZodOptional<z.ZodArray<z.ZodType<{
        archived?: boolean | undefined;
        columnKey: string;
        currencyCode?: string | null | undefined;
        helpText?: string | null | undefined;
        label: string;
        required?: boolean | undefined;
        sectionLabel?: string | null | undefined;
        selectOption?: string[] | undefined;
        specialOption?: {
            clearsNumeric: boolean;
            key: string;
            label: string;
        } | null | undefined;
        unitLabel?: string | null | undefined;
        valueType: string;
    }, import("./table-column-input.ts").VaultTableColumnInputSchemaInput, z.core.$ZodTypeInternals<{
        archived?: boolean | undefined;
        columnKey: string;
        currencyCode?: string | null | undefined;
        helpText?: string | null | undefined;
        label: string;
        required?: boolean | undefined;
        sectionLabel?: string | null | undefined;
        selectOption?: string[] | undefined;
        specialOption?: {
            clearsNumeric: boolean;
            key: string;
            label: string;
        } | null | undefined;
        unitLabel?: string | null | undefined;
        valueType: string;
    }, import("./table-column-input.ts").VaultTableColumnInputSchemaInput>>>>;
    creationKey: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    defaultCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    name: z.ZodString;
    roomId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
}, z.core.$strip>;
type VaultTableCreateDefinition = z.infer<typeof VaultTableCreateSchemaDefinition>;
export interface VaultTableCreateSchemaInput extends z.input<typeof VaultTableCreateSchemaDefinition> {
}
/**
 * @openapiSchema VaultTableCreate
 * @contractShape vault.table-create
 * @contractRole canonical
 */
export declare const VaultTableCreateSchema: z.ZodType<VaultTableCreateDefinition, VaultTableCreateSchemaInput>;
export type VaultTableCreate = z.infer<typeof VaultTableCreateSchema>;
export {};
