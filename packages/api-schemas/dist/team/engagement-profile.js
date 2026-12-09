// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamEngagementWorkflowSchema } from "./engagement-workflow.js";
import { TeamRelationshipStageSchema } from "./relationship-stage.js";
import { TeamRelationshipTypeSchema } from "./relationship-type.js";
/**
 * Structured engagement profile describing the relationship types, relationship stage, and primary workflows a team uses its workspace for.
 *
 * @openapiSchema TeamEngagementProfile
 * @contractShape team.engagement-profile
 * @contractRole canonical
 */
export const TeamEngagementProfileSchema = z.object({
    /** Relationship stage with the team's primary relationships */
    relationshipStage: TeamRelationshipStageSchema.nullish(),
    /** Ordered unique relationship types the team engages with in this workspace */
    relationshipType: z.array(TeamRelationshipTypeSchema).max(20).nullish(),
    /** Ordered unique primary workflows the team uses its workspace for */
    workflow: z.array(TeamEngagementWorkflowSchema).max(20).nullish(),
    /** Custom workflow description when workflow includes OTHER; trimmed, and cleared when blank or when OTHER is absent */
    workflowOther: z.string().max(200).nullish(),
});
