// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRequestInlineRecipientSchema } from "./request-inline-recipient.js";
/**
 * @openapiSchema TeamRequestRecipientAddition
 * @contractShape team.request-recipient-addition
 * @contractRole canonical
 */
export const TeamRequestRecipientAdditionSchema = z.object({
    /** Inline recipients to create as relationships and enroll. Defaults to empty. */
    inlineRecipient: z.array(TeamRequestInlineRecipientSchema).max(250).optional(),
    /** Existing team relationship UUIDs to enroll. Defaults to empty. */
    relationshipId: z.array(z.uuid()).max(2000).optional(),
});
