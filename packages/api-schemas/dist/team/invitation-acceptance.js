// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamInvitationEmailAcceptanceSchema } from "./invitation-email-acceptance.js";
import { TeamInvitationInboxAcceptanceSchema } from "./invitation-inbox-acceptance.js";
const TeamInvitationAcceptanceSchemaDefinition = z.union([
    TeamInvitationEmailAcceptanceSchema,
    TeamInvitationInboxAcceptanceSchema,
]);
/**
 * Accept a team invitation with exactly one of the email token or invitation UUID
 *
 * @openapiSchema TeamInvitationAcceptance
 * @contractShape team.invitation-acceptance
 * @contractRole canonical
 */
export const TeamInvitationAcceptanceSchema = TeamInvitationAcceptanceSchemaDefinition;
