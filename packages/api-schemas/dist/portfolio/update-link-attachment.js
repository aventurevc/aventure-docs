// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PortfolioUpdateLinkAttachmentSchemaDefinition = z.object({
    itemId: z.uuid().nullish(),
    label: z.string().max(200).nullish(),
    note: z.string().max(1000).nullish(),
    url: z.string().max(2048),
});
/**
 * @openapiSchema PortfolioUpdateLinkAttachmentInput
 * @endpoint POST /v1/incoming-updates/{recipientId}/submit
 * @endpoint PATCH /v1/incoming-updates/{recipientId}/draft
 * @usedBySchema IncomingUpdateDraftMutationSchema
 * @usedBySchema IncomingUpdateSubmitSchema
 * @contractShape portfolio.update-link-attachment
 * @contractRole canonical
 */
export const PortfolioUpdateLinkAttachmentSchema = PortfolioUpdateLinkAttachmentSchemaDefinition;
//# sourceMappingURL=update-link-attachment.js.map