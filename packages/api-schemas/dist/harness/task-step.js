// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const HarnessTaskStepSchemaDefinition = z.object({
    /** How to follow this step's immediate children. IN_ORDER follows applicable children in stored order; SIDE_BY_SIDE permits independent children to run together; CHOOSE_ONE takes the first child whose condition holds, in stored order, or none if no child applies. Omission means IN_ORDER. */
    childOrder: z.enum(["IN_ORDER", "SIDE_BY_SIDE", "CHOOSE_ONE"]).nullish(),
    /** Plain-language condition under which this step and its children apply. Omit for an unconditional step. This text is not an executable expression. */
    condition: z.string().nullish(),
    /** What this step does, written for the agent that runs it. */
    instruction: z.string(),
    /** OpenAPI operationId this step calls; it must be in the task's operation list. */
    operationId: z.string(),
    /** Key of this step's immediate parent in the same task. Omit for a top-level step. An expanded plan returns the qualified parent key. */
    parentStepKey: z.string().nullish(),
    /** Agent-task keys whose plans this step follows instead of restating their steps: the task then owns each named plan's steps, so a write one of them commits counts for this task too. Each must name another planned task; a key may appear once per task and delegations must not loop. */
    planTaskKey: z.array(z.string()).optional(),
    /** Whether this step must supply an analysis section when its task publishes an article analysis. Optional lens steps already require a section when accepted. */
    publishesAnalysis: z.boolean().optional(),
    /** Keys of steps in the same task that must all succeed before this step starts. Omit when none are required. An expanded plan returns qualified keys. */
    requiresStepKey: z.array(z.string()).optional(),
    /** Step key, unique within its task. */
    stepKey: z.string().optional(),
    /** True only on the full-enrichment task's unconditional top-level structural-role step: a full run pinned to this catalog revision cannot complete until the server holds a supported structural-role verdict matching the record's type, or its asks are spent and no verdict contradicts that type. Omit elsewhere. */
    structuralRoleVerdictRequired: z.boolean().nullish(),
    /** Display title for this step, when the catalog supplies one. */
    title: z.string().nullish(),
});
/**
 * One task step: its key, instruction, operation, delegated plans, and optional structure.
 *
 * @openapiSchema HarnessTaskStep
 * @contractShape harness.task-step
 * @contractRole canonical
 */
export const HarnessTaskStepSchema = HarnessTaskStepSchemaDefinition;
