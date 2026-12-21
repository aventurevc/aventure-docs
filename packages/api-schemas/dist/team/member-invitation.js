// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamInvitationDeliverySchema } from "./invitation-delivery.js";
import { TeamMemberRoleSchema } from "./member-role.js";
const TeamMemberInvitationSchemaDefinition = z.object({
    createdAt: z.iso.datetime({ offset: true }),
    /** App user who sent the invitation */
    createdBy: z.uuid(),
    /** Whether the invitation email was sent; reported only by create and resend responses. FAILED means the invitation was saved and can be resent. */
    delivery: TeamInvitationDeliverySchema.nullish(),
    /** Normalized email address the invitation was sent to */
    email: z.string(),
    /** Instant after which the invitation can no longer be accepted */
    expiresAt: z.iso.datetime({ offset: true }),
    id: z.uuid(),
    /** Role the invited person receives on acceptance */
    role: TeamMemberRoleSchema,
    /** Team the invitation joins */
    teamId: z.uuid(),
});
/**
 * @openapiSchema TeamMemberInvitation
 * @contractShape team.member-invitation
 * @contractRole canonical
 */
export const TeamMemberInvitationSchema = TeamMemberInvitationSchemaDefinition;
