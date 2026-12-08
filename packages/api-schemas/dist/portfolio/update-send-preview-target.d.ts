import { z } from "zod/v4";
declare const PortfolioUpdateSendPreviewTargetSchemaDefinition: z.ZodObject<{
    companyName: z.ZodString;
    contactName: z.ZodString;
    email: z.ZodString;
    recipientId: z.ZodUUID;
    skippedReason: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type PortfolioUpdateSendPreviewTargetDefinition = z.infer<typeof PortfolioUpdateSendPreviewTargetSchemaDefinition>;
export interface PortfolioUpdateSendPreviewTargetSchemaInput extends z.input<typeof PortfolioUpdateSendPreviewTargetSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioUpdateSendPreviewTarget
 * @endpoint GET /v1/portfolio-updates/{updateId}/preview
 * @usedBySchema PortfolioUpdateSendPreviewSchema
 * @contractShape portfolio.update-send-preview-target
 * @contractRole canonical
 */
export declare const PortfolioUpdateSendPreviewTargetSchema: z.ZodType<PortfolioUpdateSendPreviewTargetDefinition, PortfolioUpdateSendPreviewTargetSchemaInput>;
export type PortfolioUpdateSendPreviewTarget = z.infer<typeof PortfolioUpdateSendPreviewTargetSchema>;
export {};
//# sourceMappingURL=update-send-preview-target.d.ts.map