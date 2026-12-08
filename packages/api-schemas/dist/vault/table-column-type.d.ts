import { z } from "zod/v4";
/**
 * Structured cell value type for a table column.
 *
 * @openapiSchema VaultTableColumnType
 * @contractShape vault.table-column-type
 * @contractRole canonical
 */
export declare const VaultTableColumnTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
export type VaultTableColumnType = z.infer<typeof VaultTableColumnTypeSchema>;
