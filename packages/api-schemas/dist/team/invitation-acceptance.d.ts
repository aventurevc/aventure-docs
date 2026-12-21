import { z } from "zod/v4";
declare const TeamInvitationAcceptanceSchemaDefinition: z.ZodUnion<readonly [z.ZodType<{
    token: string;
}, import("./invitation-email-acceptance.ts").TeamInvitationEmailAcceptanceSchemaInput, z.core.$ZodTypeInternals<{
    token: string;
}, import("./invitation-email-acceptance.ts").TeamInvitationEmailAcceptanceSchemaInput>>, z.ZodType<{
    invitationId: string;
}, import("./invitation-inbox-acceptance.ts").TeamInvitationInboxAcceptanceSchemaInput, z.core.$ZodTypeInternals<{
    invitationId: string;
}, import("./invitation-inbox-acceptance.ts").TeamInvitationInboxAcceptanceSchemaInput>>]>;
type TeamInvitationAcceptanceDefinition = z.infer<typeof TeamInvitationAcceptanceSchemaDefinition>;
export type TeamInvitationAcceptanceSchemaInput = z.input<typeof TeamInvitationAcceptanceSchemaDefinition>;
/**
 * Accept a team invitation with exactly one of the email token or invitation UUID
 *
 * @openapiSchema TeamInvitationAcceptance
 * @contractShape team.invitation-acceptance
 * @contractRole canonical
 */
export declare const TeamInvitationAcceptanceSchema: z.ZodType<TeamInvitationAcceptanceDefinition, TeamInvitationAcceptanceSchemaInput>;
export type TeamInvitationAcceptance = z.infer<typeof TeamInvitationAcceptanceSchema>;
export {};
