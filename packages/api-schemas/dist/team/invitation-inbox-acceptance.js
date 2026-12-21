// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamInvitationInboxAcceptanceSchemaDefinition = z.strictObject({
    /** Open invitation UUID when accepting from the caller inbox */
    invitationId: z.uuid(),
});
/**
 * Accept an open invitation addressed to one of the caller's verified emails
 *
 * @openapiSchema TeamInvitationInboxAcceptance
 * @contractShape team.invitation-inbox-acceptance
 * @contractRole canonical
 */
export const TeamInvitationInboxAcceptanceSchema = TeamInvitationInboxAcceptanceSchemaDefinition;
