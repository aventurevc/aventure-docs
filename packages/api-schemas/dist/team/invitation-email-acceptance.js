// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamInvitationEmailAcceptanceSchemaDefinition = z.strictObject({
    /** Invitation token from the email link fragment */
    token: z.string().regex(/\S/).min(1).max(128),
});
/**
 * Accept an invitation using the secret from its email
 *
 * @openapiSchema TeamInvitationEmailAcceptance
 * @contractShape team.invitation-email-acceptance
 * @contractRole canonical
 */
export const TeamInvitationEmailAcceptanceSchema = TeamInvitationEmailAcceptanceSchemaDefinition;
