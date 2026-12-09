// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioUpdateSlotTypeSchema } from "../portfolio/update-slot-type.js";
const TeamRequestSlotMutationSchemaDefinition = z.object({
    description: z.string().max(4000).nullish(),
    label: z.string().max(255).nullish(),
    linkedDocumentId: z.uuid().nullish(),
    position: z.int().min(0).nullish(),
    required: z.boolean().nullish(),
    slotKey: z
        .string()
        .regex(/^[a-z][a-z0-9_]{0,63}$/)
        .max(64)
        .nullish(),
    slotType: PortfolioUpdateSlotTypeSchema.nullish(),
    /** Fulfillment and review state of one due-diligence checklist item */
    status: z.enum(["OPEN", "SUBMITTED", "APPROVED", "REJECTED"]).nullish(),
});
/**
 * @openapiSchema TeamRequestSlotMutation
 * @contractShape team.request-slot-mutation
 * @contractRole canonical
 */
export const TeamRequestSlotMutationSchema = TeamRequestSlotMutationSchemaDefinition;
