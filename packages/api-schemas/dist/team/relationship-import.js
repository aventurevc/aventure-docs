// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRelationshipImportEntrySchema } from "./relationship-import-entry.js";
import { TeamRelationshipLifecycleSchema } from "./relationship-lifecycle.js";
import { TeamRelationshipStageSchema } from "./relationship-stage.js";
import { TeamRelationshipTargetTypeSchema } from "./relationship-target-type.js";
import { TeamRelationshipTypeSchema } from "./relationship-type.js";
const TeamRelationshipImportSchemaDefinition = z.object({
    defaultTargetType: TeamRelationshipTargetTypeSchema,
    dryRun: z.boolean(),
    entry: z.array(TeamRelationshipImportEntrySchema).max(250),
    lifecycle: TeamRelationshipLifecycleSchema.nullish(),
    /** Deprecated: send lifecycle instead. */
    relationshipStage: TeamRelationshipStageSchema.nullish(),
    relationshipType: z.array(TeamRelationshipTypeSchema).max(20).nullish(),
    updateExisting: z.boolean(),
});
/**
 * @openapiSchema TeamRelationshipImport
 * @contractShape team.relationship-import
 * @contractRole canonical
 */
export const TeamRelationshipImportSchema = TeamRelationshipImportSchemaDefinition;
