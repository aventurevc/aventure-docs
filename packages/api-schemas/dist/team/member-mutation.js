// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamMemberRoleSchema } from "./member-role.js";
const TeamMemberMutationSchemaDefinition = z.object({
    /** True blocks the member's access; false restores it */
    blocked: z.boolean().nullish(),
    /** New role for the member */
    role: TeamMemberRoleSchema.nullish(),
});
/**
 * Change one team member's role or access
 *
 * @openapiSchema TeamMemberMutation
 * @contractShape team.member-mutation
 * @contractRole canonical
 */
export const TeamMemberMutationSchema = TeamMemberMutationSchemaDefinition;
