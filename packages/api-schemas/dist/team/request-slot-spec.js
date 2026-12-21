// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRequestSlotTypeSchema } from "./request-slot-type.js";
const TeamRequestSlotSpecSchemaDefinition = z.object({
    description: z.string().max(2000).nullish(),
    label: z.string().max(255),
    required: z.boolean(),
    slotKey: z
        .string()
        .regex(/^[a-z][a-z0-9_]{0,63}$/)
        .max(64)
        .nullish(),
    slotType: TeamRequestSlotTypeSchema,
});
/**
 * @openapiSchema TeamRequestSlotSpec
 * @contractShape team.request-slot-spec
 * @contractRole canonical
 */
export const TeamRequestSlotSpecSchema = TeamRequestSlotSpecSchemaDefinition;
/**
 * @deprecated Use TeamRequestSlotSpecSchema instead.
 * @openapiSchema TeamRequestSlotSpec
 * @contractShape team.request-slot-spec
 * @contractRole projection
 */
export { TeamRequestSlotSpecSchema as PortfolioUpdateSlotInputSchema, };
