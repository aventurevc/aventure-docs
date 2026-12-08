import { z } from "zod/v4";
declare const PortfolioUpdateLinkAttachmentSchemaDefinition: z.ZodObject<{
    itemId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    label: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    note: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    url: z.ZodString;
}, z.core.$strip>;
type PortfolioUpdateLinkAttachmentDefinition = z.infer<typeof PortfolioUpdateLinkAttachmentSchemaDefinition>;
export interface PortfolioUpdateLinkAttachmentSchemaInput extends z.input<typeof PortfolioUpdateLinkAttachmentSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioUpdateLinkAttachmentInput
 * @endpoint POST /v1/incoming-updates/{recipientId}/submit
 * @endpoint PATCH /v1/incoming-updates/{recipientId}/draft
 * @usedBySchema IncomingUpdateDraftMutationSchema
 * @usedBySchema IncomingUpdateSubmitSchema
 * @contractShape portfolio.update-link-attachment
 * @contractRole canonical
 */
export declare const PortfolioUpdateLinkAttachmentSchema: z.ZodType<PortfolioUpdateLinkAttachmentDefinition, PortfolioUpdateLinkAttachmentSchemaInput>;
export type PortfolioUpdateLinkAttachment = z.infer<typeof PortfolioUpdateLinkAttachmentSchema>;
export {};
//# sourceMappingURL=update-link-attachment.d.ts.map