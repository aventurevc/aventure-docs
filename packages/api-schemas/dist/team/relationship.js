// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRelationshipLifecycleSchema } from "./relationship-lifecycle.js";
import { TeamRelationshipPersonSchema } from "./relationship-person.js";
import { TeamRelationshipStageSchema } from "./relationship-stage.js";
import { TeamRelationshipStatusSchema } from "./relationship-status.js";
import { TeamRelationshipTargetTypeSchema } from "./relationship-target-type.js";
import { TeamRelationshipTypeSchema } from "./relationship-type.js";
const TeamRelationshipSchemaDefinition = z.object({
    cohort: z.string().nullish(),
    createdAt: z.iso.datetime({ offset: true }),
    entityId: z.uuid().nullish(),
    entityLogoPath: z.string().nullish(),
    entityPublicPath: z.string().nullish(),
    hasBouncedContact: z.boolean(),
    id: z.uuid(),
    /** Relationship lifecycle stage (PROSPECTIVE, CURRENT, EXITED, or ARCHIVED). Optional in responses while older production servers omit lifecycle. */
    lifecycle: TeamRelationshipLifecycleSchema.optional(),
    name: z.string(),
    notes: z.string().nullish(),
    ownerUserId: z.uuid().nullish(),
    person: z.array(TeamRelationshipPersonSchema),
    personEntityId: z.uuid().nullish(),
    relationshipStage: TeamRelationshipStageSchema,
    relationshipType: z.array(TeamRelationshipTypeSchema),
    revision: z.int(),
    stage: z.string().nullish(),
    status: TeamRelationshipStatusSchema,
    targetType: TeamRelationshipTargetTypeSchema,
    teamId: z.uuid(),
    updatedAt: z.iso.datetime({ offset: true }),
    website: z.string().nullish(),
});
/**
 * @openapiSchema TeamRelationship
 * @contractShape team.relationship
 * @contractRole canonical
 */
export const TeamRelationshipSchema = TeamRelationshipSchemaDefinition;
