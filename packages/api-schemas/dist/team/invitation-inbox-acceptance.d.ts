import { z } from "zod/v4";
declare const TeamInvitationInboxAcceptanceSchemaDefinition: z.ZodObject<{
    invitationId: z.ZodUUID;
}, z.core.$strict>;
type TeamInvitationInboxAcceptanceDefinition = z.infer<typeof TeamInvitationInboxAcceptanceSchemaDefinition>;
export interface TeamInvitationInboxAcceptanceSchemaInput extends z.input<typeof TeamInvitationInboxAcceptanceSchemaDefinition> {
}
/**
 * Accept an open invitation addressed to one of the caller's verified emails
 *
 * @openapiSchema TeamInvitationInboxAcceptance
 * @contractShape team.invitation-inbox-acceptance
 * @contractRole canonical
 */
export declare const TeamInvitationInboxAcceptanceSchema: z.ZodType<TeamInvitationInboxAcceptanceDefinition, TeamInvitationInboxAcceptanceSchemaInput>;
export type TeamInvitationInboxAcceptance = z.infer<typeof TeamInvitationInboxAcceptanceSchema>;
export {};
