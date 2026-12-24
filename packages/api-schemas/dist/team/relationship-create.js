// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRelationshipContactCreateSchema } from "./relationship-contact-create.js";
import { TeamRelationshipLifecycleSchema } from "./relationship-lifecycle.js";
import { TeamRelationshipStageSchema } from "./relationship-stage.js";
import { TeamRelationshipStatusSchema } from "./relationship-status.js";
import { TeamRelationshipTargetTypeSchema } from "./relationship-target-type.js";
import { TeamRelationshipTypeSchema } from "./relationship-type.js";
const TeamRelationshipCreateSchemaDefinition = z.object({
    cohort: z.string().max(120).nullish(),
    creationKey: z.uuid().nullish(),
    lifecycle: TeamRelationshipLifecycleSchema.nullish(),
    name: z.string().max(200),
    notes: z.string().max(4000).nullish(),
    ownerUserId: z.uuid().nullish(),
    person: z.array(TeamRelationshipContactCreateSchema).max(100),
    personEntityId: z.uuid().nullish(),
    /** Deprecated: send lifecycle instead. */
    relationshipStage: TeamRelationshipStageSchema.nullish(),
    relationshipType: z.array(TeamRelationshipTypeSchema).max(20).nullish(),
    /** Deprecated and ignored: send lifecycle instead. */
    stage: z.string().max(80).nullish(),
    /** Deprecated: send lifecycle instead. */
    status: TeamRelationshipStatusSchema.nullish(),
    targetType: TeamRelationshipTargetTypeSchema,
    website: z.string().max(2048).nullish(),
});
/**
 * @openapiSchema TeamRelationshipCreate
 * @contractShape team.relationship-create
 * @contractRole canonical
 */
export const TeamRelationshipCreateSchema = TeamRelationshipCreateSchemaDefinition;
