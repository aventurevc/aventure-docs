// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { PortfolioCompanyStatusSchema } from "../portfolio/company-status.js";
import { TeamRelationshipStageSchema } from "./relationship-stage.js";
import { TeamRelationshipTargetTypeSchema } from "./relationship-target-type.js";
import { TeamRelationshipTypeSchema } from "./relationship-type.js";
const TeamRelationshipMutationSchemaDefinition = z.object({
    cohort: z.string().max(120).nullish(),
    expectedRevision: z.int().nullish(),
    name: z.string().max(200).nullish(),
    notes: z.string().max(4000).nullish(),
    ownerUserId: z.uuid().nullish(),
    personEntityId: z.uuid().nullish(),
    relationshipStage: TeamRelationshipStageSchema.nullish(),
    relationshipType: z.array(TeamRelationshipTypeSchema).max(20).nullish(),
    stage: z.string().max(80).nullish(),
    status: PortfolioCompanyStatusSchema.nullish(),
    targetType: TeamRelationshipTargetTypeSchema.nullish(),
    website: z.string().max(2048).nullish(),
});
/**
 * @openapiSchema TeamRelationshipMutation
 * @contractShape team.relationship-mutation
 * @contractRole canonical
 */
export const TeamRelationshipMutationSchema = TeamRelationshipMutationSchemaDefinition;
