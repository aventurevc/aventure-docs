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
 * @usedBySchema IncomingUpdateDetailSchema
 * @usedBySchema PortfolioUpdateRecipientDetailSchema
 * @usedBySchema PortfolioUpdateSchema
 * @usedBySchema VaultTableSchema
 * @contractShape vault.table-column
 * @contractRole canonical
 */
export declare const VaultTableColumnSchema: z.ZodType<VaultTableColumnDefinition, VaultTableColumnSchemaInput>;
export type VaultTableColumn = z.infer<typeof VaultTableColumnSchema>;
export {};
//# sourceMappingURL=table-column.d.ts.map