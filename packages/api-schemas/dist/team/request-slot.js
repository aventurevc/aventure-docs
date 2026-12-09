// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateSlotTypeSchema } from "../portfolio/update-slot-type.js";
const TeamRequestSlotSchemaDefinition = z.object({
    createdAt: z.iso.datetime({ offset: true }),
    description: z.string().max(2000).nullish(),
    id: z.uuid(),
    label: z.string().max(255),
    linkedDocumentId: z.uuid().nullish(),
    position: z.int(),
    requestId: z.uuid(),
    required: z.boolean(),
    reviewedAt: z.iso.datetime({ offset: true }).nullish(),
    reviewedByUserId: z.uuid().nullish(),
    slotKey: z
        .string()
        .regex(/^[a-z][a-z0-9_]{0,63}$/)
        .max(64)
        .nullish(),
    slotType: PortfolioUpdateSlotTypeSchema,
    /** Fulfillment and review state of one due-diligence checklist item */
    status: z.enum(["OPEN", "SUBMITTED", "APPROVED", "REJECTED"]),
    updatedAt: z.iso.datetime({ offset: true }),
});
/**
 * @openapiSchema TeamRequestSlot
 * @contractShape team.request-slot
 * @contractRole canonical
 */
export const TeamRequestSlotSchema = TeamRequestSlotSchemaDefinition;
