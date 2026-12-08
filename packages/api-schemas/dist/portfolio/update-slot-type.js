// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PortfolioUpdateSlotTypeSchemaKnownMembers = z.enum(["FILE", "URL"]);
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
export const PortfolioUpdateSlotTypeSchema = Object.assign(z.union([PortfolioUpdateSlotTypeSchemaKnownMembers, z.string()]), { enum: PortfolioUpdateSlotTypeSchemaKnownMembers.enum });
//# sourceMappingURL=update-slot-type.js.map