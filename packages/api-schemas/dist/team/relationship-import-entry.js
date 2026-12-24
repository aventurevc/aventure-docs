// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRelationshipLifecycleSchema } from "./relationship-lifecycle.js";
import { TeamRelationshipStageSchema } from "./relationship-stage.js";
import { TeamRelationshipTargetTypeSchema } from "./relationship-target-type.js";
import { TeamRelationshipTypeSchema } from "./relationship-type.js";
const TeamRelationshipImportEntrySchemaDefinition = z.object({
    cohort: z.string().max(120).nullish(),
    contactEmail: z.string().max(320).nullish(),
    contactName: z.string().max(200).nullish(),
    contactRoleTitle: z.string().max(120).nullish(),
    lifecycle: TeamRelationshipLifecycleSchema.nullish(),
    name: z.string().max(200),
    personEntityId: z.uuid().nullish(),
    /** Deprecated: send lifecycle instead. */
    relationshipStage: TeamRelationshipStageSchema.nullish(),
    relationshipType: z.array(TeamRelationshipTypeSchema).max(20).nullish(),
    /** Deprecated and ignored: send lifecycle instead. */
    stage: z.string().max(80).nullish(),
    targetType: TeamRelationshipTargetTypeSchema.nullish(),
    website: z.string().max(2048).nullish(),
});
/**
 * @openapiSchema TeamRelationshipImportEntry
 * @contractShape team.relationship-import-entry
 * @contractRole canonical
 */
export const TeamRelationshipImportEntrySchema = TeamRelationshipImportEntrySchemaDefinition;
