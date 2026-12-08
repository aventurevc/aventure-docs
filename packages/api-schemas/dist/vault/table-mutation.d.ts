import { z } from "zod/v4";
declare const VaultTableMutationSchemaDefinition: z.ZodObject<{
    column: z.ZodOptional<z.ZodNullable<z.ZodArray<z.ZodType<{
        archived: boolean;
        columnKey: string;
        currencyCode?: string | null | undefined;
        helpText?: string | null | undefined;
        label: string;
        required: boolean;
        sectionLabel?: string | null | undefined;
        selectOption: string[];
        specialOption?: {
            clearsNumeric: boolean;
            key: string;
            label: string;
        } | null | undefined;
        unitLabel?: string | null | undefined;
        valueType: string;
    }, import("./table-column-input.ts").VaultTableColumnInputSchemaInput, z.core.$ZodTypeInternals<{
        archived: boolean;
        columnKey: string;
        currencyCode?: string | null | undefined;
        helpText?: string | null | undefined;
        label: string;
        required: boolean;
        sectionLabel?: string | null | undefined;
        selectOption: string[];
        specialOption?: {
            clearsNumeric: boolean;
            key: string;
            label: string;
        } | null | undefined;
        unitLabel?: string | null | undefined;
        valueType: string;
    }, import("./table-column-input.ts").VaultTableColumnInputSchemaInput>>>>>;
    defaultCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    expectedRevision: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    roomId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
}, z.core.$strip>;
type VaultTableMutationDefinition = z.infer<typeof VaultTableMutationSchemaDefinition>;
export interface VaultTableMutationSchemaInput extends z.input<typeof VaultTableMutationSchemaDefinition> {
}
/**
 * @openapiSchema VaultTableMutation
 * @endpoint PATCH /v1/tables/{tableId}
 * @contractShape vault.table-mutation
 * @contractRole canonical
 */
export declare const VaultTableMutationSchema: z.ZodType<VaultTableMutationDefinition, VaultTableMutationSchemaInput>;
export type VaultTableMutation = z.infer<typeof VaultTableMutationSchema>;
export {};
//# sourceMappingURL=table-mutation.d.ts.map