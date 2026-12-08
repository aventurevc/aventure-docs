// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultTableCellValueSchemaDefinition = z.object({
    /** Selected special option key when non-numeric special status applies */
    specialOption: z.string().max(64).nullish(),
    /** Scalar value serialized as string (number, ISO date, boolean, or text) */
    value: z.string().max(4000).nullish(),
});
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
export const VaultTableCellValueSchema = VaultTableCellValueSchemaDefinition;
//# sourceMappingURL=table-cell-value.js.map