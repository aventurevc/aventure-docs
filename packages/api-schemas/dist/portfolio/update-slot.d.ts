import { z } from "zod/v4";
declare const PortfolioUpdateSlotSchemaDefinition: z.ZodObject<{
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    id: z.ZodUUID;
    label: z.ZodString;
    position: z.ZodInt;
    required: z.ZodBoolean;
    slotKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    slotType: z.ZodUnion<readonly [z.ZodEnum<{
        FILE: "FILE";
        URL: "URL";
    }>, z.ZodString]> & {
        enum: {
            FILE: "FILE";
            URL: "URL";
        };
    };
}, z.core.$strip>;
type PortfolioUpdateSlotDefinition = z.infer<typeof PortfolioUpdateSlotSchemaDefinition>;
export interface PortfolioUpdateSlotSchemaInput extends z.input<typeof PortfolioUpdateSlotSchemaDefinition> {
}
/**
 * @openapiSchema PortfolioUpdateSlot
 * @endpoint GET /v1/incoming-updates/{recipientId}
 * @endpoint GET /v1/portfolio-update-recipients/{recipientId}
 * @endpoint GET /v1/portfolio-updates/{updateId}
 * @endpoint GET /v1/teams/{teamId}/portfolio-updates
 * @endpoint POST /v1/incoming-updates/{recipientId}/submit
 * @endpoint POST /v1/portfolio-update-recipients/{recipientId}/review
 * @endpoint POST /v1/teams/{teamId}/portfolio-updates
 * @endpoint PATCH /v1/incoming-updates/{recipientId}/draft
 * @endpoint PATCH /v1/portfolio-updates/{updateId}
 * @usedBySchema IncomingUpdateDetailSchema
 * @usedBySchema PortfolioUpdateRecipientDetailSchema
 * @usedBySchema PortfolioUpdateSchema
 * @contractShape portfolio.update-slot
 * @contractRole canonical
 */
export declare const PortfolioUpdateSlotSchema: z.ZodType<PortfolioUpdateSlotDefinition, PortfolioUpdateSlotSchemaInput>;
export type PortfolioUpdateSlot = z.infer<typeof PortfolioUpdateSlotSchema>;
export {};
//# sourceMappingURL=update-slot.d.ts.map