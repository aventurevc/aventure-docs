import { z } from "zod/v4";
declare const PortfolioUpdateSendPreviewSchemaDefinition: z.ZodObject<{
    deliverableCount: z.ZodInt;
    sampleBody: z.ZodString;
    sampleSubject: z.ZodString;
    skippedCount: z.ZodInt;
    target: z.ZodArray<z.ZodType<{
        companyName: string;
        contactName: string;
        email: string;
        recipientId: string;
        skippedReason?: string | null | undefined;
    }, import("./update-send-preview-target.ts").PortfolioUpdateSendPreviewTargetSchemaInput, z.core.$ZodTypeInternals<{
        companyName: string;
        contactName: string;
        email: string;
        recipientId: string;
        skippedReason?: string | null | undefined;
    }, import("./update-send-preview-target.ts").PortfolioUpdateSendPreviewTargetSchemaInput>>>;
    updateId: z.ZodUUID;
    warning: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
type PortfolioUpdateSendPreviewDefinition = z.infer<typeof PortfolioUpdateSendPreviewSchemaDefinition>;
export interface PortfolioUpdateSendPreviewSchemaInput extends z.input<typeof PortfolioUpdateSendPreviewSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioUpdateSendPreview
 * @endpoint GET /v1/portfolio-updates/{updateId}/preview
 * @contractShape portfolio.update-send-preview
 * @contractRole canonical
 */
export declare const PortfolioUpdateSendPreviewSchema: z.ZodType<PortfolioUpdateSendPreviewDefinition, PortfolioUpdateSendPreviewSchemaInput>;
export type PortfolioUpdateSendPreview = z.infer<typeof PortfolioUpdateSendPreviewSchema>;
export {};
//# sourceMappingURL=update-send-preview.d.ts.map