import { z } from "zod/v4";
/**
 * Whether a checklist slot expects an uploaded file or a URL link.
 *
 * @openapiSchema PortfolioUpdateSlotType
 * @endpoint GET /v1/incoming-updates/{recipientId}
 * @endpoint GET /v1/portfolio-update-recipients/{recipientId}
 * @endpoint GET /v1/portfolio-updates/{updateId}
 * @endpoint GET /v1/teams/{teamId}/portfolio-updates
 * @endpoint POST /v1/incoming-updates/{recipientId}/submit
 * @endpoint POST /v1/portfolio-update-recipients/{recipientId}/review
 * @endpoint POST /v1/teams/{teamId}/portfolio-updates
 * @endpoint PATCH /v1/incoming-updates/{recipientId}/draft
 * @endpoint PATCH /v1/portfolio-updates/{updateId}
 * @usedBySchema PortfolioUpdateAttachmentSchema
 * @usedBySchema PortfolioUpdateSlotInputSchema
 * @usedBySchema PortfolioUpdateSlotSchema
 * @contractShape portfolio.update-slot-type
 * @contractRole canonical
 */
export declare const PortfolioUpdateSlotTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    FILE: "FILE";
    URL: "URL";
}>, z.ZodString]> & {
    enum: {
        FILE: "FILE";
        URL: "URL";
    };
};
export type PortfolioUpdateSlotType = z.infer<typeof PortfolioUpdateSlotTypeSchema>;
//# sourceMappingURL=update-slot-type.d.ts.map