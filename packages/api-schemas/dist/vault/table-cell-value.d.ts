import { z } from "zod/v4";
declare const VaultTableCellValueSchemaDefinition: z.ZodObject<{
    specialOption: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    value: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type VaultTableCellValueDefinition = z.infer<typeof VaultTableCellValueSchemaDefinition>;
export interface VaultTableCellValueSchemaInput extends z.input<typeof VaultTableCellValueSchemaDefinition> {
}
/**
 * @openapiSchema VaultTableCellValue
 * @endpoint GET /v1/incoming-updates/{recipientId}
 * @endpoint GET /v1/portfolio-update-recipients/{recipientId}
 * @endpoint GET /v1/tables/{tableId}/entries
 * @endpoint POST /v1/incoming-updates/{recipientId}/submit
 * @endpoint POST /v1/portfolio-update-recipients/{recipientId}/review
 * @endpoint PATCH /v1/incoming-updates/{recipientId}/draft
 * @endpoint PUT /v1/tables/{tableId}/entries
 * @usedBySchema IncomingUpdateDetailSchema
 * @usedBySchema IncomingUpdateDraftMutationSchema
 * @usedBySchema IncomingUpdateSubmitSchema
 * @usedBySchema PortfolioUpdateRecipientDetailSchema
 * @usedBySchema VaultTableEntryMutationSchema
 * @usedBySchema VaultTableEntrySchema
 * @contractShape vault.table-cell-value
 * @contractRole canonical
 */
export declare const VaultTableCellValueSchema: z.ZodType<VaultTableCellValueDefinition, VaultTableCellValueSchemaInput>;
export type VaultTableCellValue = z.infer<typeof VaultTableCellValueSchema>;
export {};
//# sourceMappingURL=table-cell-value.d.ts.map