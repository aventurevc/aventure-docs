// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateSlotTypeSchema } from "./update-slot-type.js";
const PortfolioUpdateAttachmentSchemaDefinition = z.object({
    attachmentType: PortfolioUpdateSlotTypeSchema,
    createdAt: z.iso.datetime({ offset: true }),
    documentId: z.uuid().nullish(),
    filename: z.string().nullish(),
    id: z.uuid(),
    itemId: z.uuid().nullish(),
    note: z.string().nullish(),
    recipientId: z.uuid(),
    submissionId: z.uuid().nullish(),
    urlLabel: z.string().nullish(),
    urlValue: z.string().nullish(),
});
/**
 * @openapiSchema PortfolioUpdateAttachment
 * @endpoint GET /v1/incoming-updates/{recipientId}
 * @endpoint GET /v1/portfolio-update-recipients/{recipientId}
 * @endpoint POST /v1/incoming-updates/{recipientId}/submit
 * @endpoint POST /v1/portfolio-update-recipients/{recipientId}/review
 * @endpoint PATCH /v1/incoming-updates/{recipientId}/draft
 * @usedBySchema IncomingUpdateDetailSchema
 * @usedBySchema PortfolioUpdateRecipientDetailSchema
 * @contractShape portfolio.update-attachment
 * @contractRole canonical
 */
export const PortfolioUpdateAttachmentSchema = PortfolioUpdateAttachmentSchemaDefinition;
//# sourceMappingURL=update-attachment.js.map