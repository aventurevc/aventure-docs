import { z } from "zod/v4";
declare const TeamInvitationEmailAcceptanceSchemaDefinition: z.ZodObject<{
    token: z.ZodString;
}, z.core.$strict>;
type TeamInvitationEmailAcceptanceDefinition = z.infer<typeof TeamInvitationEmailAcceptanceSchemaDefinition>;
export interface TeamInvitationEmailAcceptanceSchemaInput extends z.input<typeof TeamInvitationEmailAcceptanceSchemaDefinition> {
}
/**
 * Accept an invitation using the secret from its email
 *
 * @openapiSchema TeamInvitationEmailAcceptance
 * @contractShape team.invitation-email-acceptance
 * @contractRole canonical
 */
export declare const TeamInvitationEmailAcceptanceSchema: z.ZodType<TeamInvitationEmailAcceptanceDefinition, TeamInvitationEmailAcceptanceSchemaInput>;
export type TeamInvitationEmailAcceptance = z.infer<typeof TeamInvitationEmailAcceptanceSchema>;
export {};
