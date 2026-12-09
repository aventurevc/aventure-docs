// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const HelpResolutionOutcomeSchemaKnownMembers = z.enum([
    "TASK_PLAN",
    "OPERATION_ADVICE",
    "CLARIFY",
    "ABSTAIN",
]);
/**
 * Outcome of a resolve request.
 *
 * @openapiSchema HelpResolutionOutcome
 * @contractShape help.resolution-outcome
 * @contractRole canonical
 */
export const HelpResolutionOutcomeSchema = Object.assign(z.union([HelpResolutionOutcomeSchemaKnownMembers, z.string()]), { enum: HelpResolutionOutcomeSchemaKnownMembers.enum });
