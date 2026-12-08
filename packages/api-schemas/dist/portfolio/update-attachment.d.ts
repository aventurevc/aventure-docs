import { z } from "zod/v4";
declare const PortfolioUpdateAttachmentSchemaDefinition: z.ZodObject<{
    attachmentType: z.ZodUnion<readonly [z.ZodEnum<{
        FILE: "FILE";
        URL: "URL";
    }>, z.ZodString]> & {
        enum: {
            FILE: "FILE";
            URL: "URL";
        };
    };
    createdAt: z.ZodISODateTime;
    documentId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    filename: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    id: z.ZodUUID;
    itemId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    note: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    recipientId: z.ZodUUID;
    submissionId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    urlLabel: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    urlValue: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type PortfolioUpdateAttachmentDefinition = z.infer<typeof PortfolioUpdateAttachmentSchemaDefinition>;
export interface PortfolioUpdateAttachmentSchemaInput extends z.input<typeof PortfolioUpdateAttachmentSchemaDefinition> {
}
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
export declare const PortfolioUpdateAttachmentSchema: z.ZodType<PortfolioUpdateAttachmentDefinition, PortfolioUpdateAttachmentSchemaInput>;
export type PortfolioUpdateAttachment = z.infer<typeof PortfolioUpdateAttachmentSchema>;
export {};
//# sourceMappingURL=update-attachment.d.ts.map