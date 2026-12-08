import { z } from "zod/v4";
/**
 * @openapiSchema VaultTableSpecialOption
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
//# sourceMappingURL=table-special-option.d.ts.map