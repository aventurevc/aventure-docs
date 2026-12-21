// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRequestSlotTypeSchema } from "./request-slot-type.js";
const TeamRequestChecklistSlotSchemaDefinition = z.object({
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
    slotType: TeamRequestSlotTypeSchema,
});
/**
 * Checklist slot without internal document or review details.
 *
 * @openapiSchema TeamRequestChecklistSlot
 * @contractShape team.request-checklist-slot
 * @contractRole canonical
 */
export const TeamRequestChecklistSlotSchema = TeamRequestChecklistSlotSchemaDefinition;
/**
 * @deprecated Use TeamRequestChecklistSlotSchema instead.
 * @openapiSchema TeamRequestChecklistSlot
 * @contractShape team.request-checklist-slot
 * @contractRole projection
 */
export { TeamRequestChecklistSlotSchema as PortfolioUpdateSlotSchema, };
