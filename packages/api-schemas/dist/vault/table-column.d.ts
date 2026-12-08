import { z } from "zod/v4";
declare const VaultTableColumnSchemaDefinition: z.ZodObject<{
    archivedAt: z.ZodOptional<z.ZodNullable<z.ZodISODateTime>>;
    columnKey: z.ZodString;
    currencyCode: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    helpText: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    id: z.ZodUUID;
    label: z.ZodString;
    position: z.ZodInt;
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
type VaultTableColumnDefinition = z.infer<typeof VaultTableColumnSchemaDefinition>;
export interface VaultTableColumnSchemaInput extends z.input<typeof VaultTableColumnSchemaDefinition> {
}
/**
 * @openapiSchema VaultTableColumn
 * @contractShape vault.table-column
 * @contractRole canonical
 */
export declare const VaultTableColumnSchema: z.ZodType<VaultTableColumnDefinition, VaultTableColumnSchemaInput>;
export type VaultTableColumn = z.infer<typeof VaultTableColumnSchema>;
export {};
