// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamMemberRoleSchema } from "./member-role.js";
const TeamMemberInvitationCreateSchemaDefinition = z.object({
    /** Email address to invite */
    email: z.email().max(320).nullable(),
    /** Role to grant on acceptance; MEMBER when omitted */
    role: TeamMemberRoleSchema.nullish(),
});
/**
 * Invite one person to a team
 *
 * @openapiSchema TeamMemberInvitationCreate
 * @contractShape team.member-invitation-create
 * @contractRole canonical
 */
export const TeamMemberInvitationCreateSchema = TeamMemberInvitationCreateSchemaDefinition;
