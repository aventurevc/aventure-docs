// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamMemberRoleSchema } from "./member-role.js";
const TeamMemberSchemaDefinition = z.object({
    /** When the member was blocked; absent while the member is active */
    blockedAt: z.iso.datetime({ offset: true }).nullish(),
    /** Point-in-time hint of whether leaving is permitted, read in the same snapshot as the roster; leave rechecks under its write transaction and can still refuse. Present only on the caller's own row and omitted on every other row */
    canLeave: z.boolean().nullish(),
    /** Verified email address of the member */
    email: z.string(),
    /** When the member joined; absent for memberships that predate the record */
    joinedAt: z.iso.datetime({ offset: true }).nullish(),
    /** Display name of the member, when the account has one */
    name: z.string().nullish(),
    /** Whether this member is the team owner */
    owner: z.boolean(),
    /** Effective role; the team owner always reads as ADMIN */
    role: TeamMemberRoleSchema,
    /** App user identifier of the member */
    userId: z.uuid(),
});
/**
 * @openapiSchema TeamMember
 * @contractShape team.member
 * @contractRole canonical
 */
export const TeamMemberSchema = TeamMemberSchemaDefinition;
