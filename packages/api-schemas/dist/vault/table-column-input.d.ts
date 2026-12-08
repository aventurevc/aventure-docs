import { z } from "zod/v4";
declare const VaultTableColumnInputSchemaDefinition: z.ZodObject<{
    archived: z.ZodBoolean;
    columnKey: z.ZodString;
    currencyCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    helpText: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    label: z.ZodString;
    required: z.ZodBoolean;
    sectionLabel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    selectOption: z.ZodArray<z.ZodString>;
    specialOption: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        clearsNumeric: z.ZodBoolean;
        key: z.ZodString;
        label: z.ZodString;
    }, z.core.$strip>>>;
    unitLabel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    valueType: z.ZodUnion<readonly [z.ZodEnum<{
        BOOLEAN: "BOOLEAN";
        CURRENCY: "CURRENCY";
        DATE: "DATE";
        INTEGER: "INTEGER";
        NUMBER: "NUMBER";
        PERCENT: "PERCENT";
        SELECT: "SELECT";
        TEXT: "TEXT";
    }>, z.ZodString]> & {
        enum: {
            BOOLEAN: "BOOLEAN";
            CURRENCY: "CURRENCY";
            DATE: "DATE";
            INTEGER: "INTEGER";
            NUMBER: "NUMBER";
            PERCENT: "PERCENT";
            SELECT: "SELECT";
            TEXT: "TEXT";
        };
    };
}, z.core.$strip>;
type VaultTableColumnInputDefinition = z.infer<typeof VaultTableColumnInputSchemaDefinition>;
export interface VaultTableColumnInputSchemaInput extends z.input<typeof VaultTableColumnInputSchemaDefinition> {
}
/**
 * @openapiSchema VaultTableColumnInput
 * @endpoint POST /v1/teams/{teamId}/tables
 * @endpoint PATCH /v1/tables/{tableId}
 * @usedBySchema VaultTableCreateSchema
 * @usedBySchema VaultTableMutationSchema
 * @contractShape vault.table-column-input
 * @contractRole canonical
 */
export declare const VaultTableColumnInputSchema: z.ZodType<VaultTableColumnInputDefinition, VaultTableColumnInputSchemaInput>;
export type VaultTableColumnInput = z.infer<typeof VaultTableColumnInputSchema>;
export {};
//# sourceMappingURL=table-column-input.d.ts.map