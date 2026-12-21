// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamInvitationDeliverySchemaKnownMembers = z.enum(["SENT", "FAILED"]);
/**
 * SENT when the provider accepted the email; FAILED when the invitation was saved but the email could not be confirmed as sent.
 *
 * @openapiSchema TeamInvitationDelivery
 * @contractShape team.invitation-delivery
 * @contractRole canonical
 */
export const TeamInvitationDeliverySchema = Object.assign(z.union([TeamInvitationDeliverySchemaKnownMembers, z.string()]), { enum: TeamInvitationDeliverySchemaKnownMembers.enum });
