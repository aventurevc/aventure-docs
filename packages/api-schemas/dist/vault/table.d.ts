import { z } from "zod/v4";
declare const VaultTableSchemaDefinition: z.ZodObject<{
    column: z.ZodArray<z.ZodType<{
        archivedAt?: string | null | undefined;
        columnKey: string;
        currencyCode?: string | null | undefined;
        helpText?: string | null | undefined;
        id: string;
        label: string;
        position: number;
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
    }, import("./table-column.ts").VaultTableColumnSchemaInput, z.core.$ZodTypeInternals<{
        archivedAt?: string | null | undefined;
        columnKey: string;
        currencyCode?: string | null | undefined;
        helpText?: string | null | undefined;
        id: string;
        label: string;
        position: number;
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
    }, import("./table-column.ts").VaultTableColumnSchemaInput>>>;
    createdAt: z.ZodISODateTime;
    defaultCurrency: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    id: z.ZodUUID;
    name: z.ZodString;
    revision: z.ZodInt;
    roomId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    teamId: z.ZodUUID;
    updatedAt: z.ZodISODateTime;
}, z.core.$strip>;
type VaultTableDefinition = z.infer<typeof VaultTableSchemaDefinition>;
export interface VaultTableSchemaInput extends z.input<typeof VaultTableSchemaDefinition> {
}
/**
 * @openapiSchema VaultTable
 * @endpoint GET /v1/tables/{tableId}
 * @endpoint GET /v1/teams/{teamId}/tables
 * @endpoint POST /v1/teams/{teamId}/tables
 * @endpoint PATCH /v1/tables/{tableId}
 * @contractShape vault.table
 * @contractRole canonical
 */
export declare const VaultTableSchema: z.ZodType<VaultTableDefinition, VaultTableSchemaInput>;
export type VaultTable = z.infer<typeof VaultTableSchema>;
export {};
//# sourceMappingURL=table.d.ts.map