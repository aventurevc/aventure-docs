// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamMemberRoleSchemaKnownMembers = z.enum(["ADMIN", "MANAGER", "MEMBER"]);
/**
 * Team role: ADMIN manages team settings, members, and invitations; MANAGER manages content; MEMBER works with workspace resources.
 *
 * @openapiSchema TeamMemberRole
 * @endpoint GET /v1/teams
 * @endpoint GET /v1/teams/{teamId}
 * @usedBySchema TeamSchema
 * @contractShape team.member-role
 * @contractRole canonical
 */
export const TeamMemberRoleSchema = Object.assign(z.union([TeamMemberRoleSchemaKnownMembers, z.string()]), { enum: TeamMemberRoleSchemaKnownMembers.enum });
//# sourceMappingURL=member-role.js.map