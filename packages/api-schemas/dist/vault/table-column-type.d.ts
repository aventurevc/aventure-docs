import { z } from "zod/v4";
/**
 * Structured cell value type for a table column.
 *
 * @openapiSchema VaultTableColumnType
 * @endpoint GET /v1/incoming-updates/{recipientId}
 * @endpoint GET /v1/portfolio-update-recipients/{recipientId}
 * @endpoint GET /v1/portfolio-updates/{updateId}
 * @endpoint GET /v1/tables/{tableId}
 * @endpoint GET /v1/teams/{teamId}/portfolio-updates
 * @endpoint GET /v1/teams/{teamId}/tables
 * @endpoint POST /v1/incoming-updates/{recipientId}/submit
 * @endpoint POST /v1/portfolio-update-recipients/{recipientId}/review
 * @endpoint POST /v1/teams/{teamId}/portfolio-updates
 * @endpoint POST /v1/teams/{teamId}/tables
 * @endpoint PATCH /v1/incoming-updates/{recipientId}/draft
 * @endpoint PATCH /v1/portfolio-updates/{updateId}
 * @endpoint PATCH /v1/tables/{tableId}
 * @usedBySchema VaultTableColumnInputSchema
 * @usedBySchema VaultTableColumnSchema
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
//# sourceMappingURL=table-column-type.d.ts.map