// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateSlotTypeSchema } from "./update-slot-type.js";
const PortfolioUpdateSlotSchemaDefinition = z.object({
    description: z.string().max(2000).nullish(),
    id: z.uuid(),
    label: z.string().max(255),
    position: z.int(),
    required: z.boolean(),
    slotKey: z
        .string()
        .regex(/^[a-z][a-z0-9_]{0,63}$/)
        .max(64)
        .nullish(),
    slotType: PortfolioUpdateSlotTypeSchema,
});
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
export const PortfolioUpdateSlotSchema = PortfolioUpdateSlotSchemaDefinition;
//# sourceMappingURL=update-slot.js.map