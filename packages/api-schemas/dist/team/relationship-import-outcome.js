// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { TeamRelationshipImportEntryOutcomeSchema } from "./relationship-import-entry-outcome.js";
import { TeamRelationshipLifecycleSchema } from "./relationship-lifecycle.js";
import { TeamRelationshipStageSchema } from "./relationship-stage.js";
import { TeamRelationshipTargetTypeSchema } from "./relationship-target-type.js";
import { TeamRelationshipTypeSchema } from "./relationship-type.js";
const TeamRelationshipImportOutcomeSchemaDefinition = z.object({
    createdCount: z.int(),
    /** Default relationship lifecycle applied to imported rows when omitted per entry. Optional in responses while older production servers omit defaultLifecycle. */
    defaultLifecycle: TeamRelationshipLifecycleSchema.optional(),
    defaultRelationshipStage: TeamRelationshipStageSchema,
    defaultRelationshipType: z.array(TeamRelationshipTypeSchema),
    defaultTargetType: TeamRelationshipTargetTypeSchema,
    dryRun: z.boolean(),
    entry: z.array(TeamRelationshipImportEntryOutcomeSchema),
    invalidCount: z.int(),
    skippedCount: z.int(),
    totalCount: z.int(),
    updatedCount: z.int(),
});
/**
 * @openapiSchema TeamRelationshipImportOutcome
 * @contractShape team.relationship-import-outcome
 * @contractRole canonical
 */
export const TeamRelationshipImportOutcomeSchema = TeamRelationshipImportOutcomeSchemaDefinition;
