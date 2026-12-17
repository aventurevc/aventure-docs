// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRequestRecipientAdditionSchema } from "./request-recipient-addition.js";
const TeamTaskAssignSchemaDefinition = z.object({
    /** Optional due date override applied to this task when assigning. */
    dueAt: z.iso.datetime({ offset: true }).nullish(),
    /** Existing relationships and/or inline invitees to assign this task to. */
    recipient: TeamRequestRecipientAdditionSchema.optional(),
    replyToEmail: z.email().max(320).nullish(),
    /** Queue invitation emails immediately after assigning. Defaults to false. */
    sendEmail: z.boolean().optional(),
    senderName: z.string().max(120).nullish(),
    senderTitle: z.string().max(120).nullish(),
});
/**
 * @openapiSchema TeamTaskAssignInput
 * @contractShape team.task-assign
 * @contractRole canonical
 */
export const TeamTaskAssignSchema = TeamTaskAssignSchemaDefinition;
