// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { HarnessTaskNoWriteOutcomeSchema } from "./task-no-write-outcome.js";
import { HarnessTaskPlanLayerSchema } from "./task-plan-layer.js";
import { HarnessTaskPlanStepSchema } from "./task-plan-step.js";
import { HarnessTaskWriteGuidanceEntrySchema } from "./task-write-guidance-entry.js";
import { HarnessTaskSchema } from "./task.js";
/**
 * One catalog task's typed inputs and ordered steps with derived CLI commands and MCP tools, read from the stated catalog revision.
 *
 * @openapiSchema HarnessTaskPlan
 * @contractShape harness.task-plan
 * @contractRole canonical
 */
export const HarnessTaskPlanSchema = z.object({
    /** Stored catalog revision this plan was read from. */
    catalogRevision: z.int().optional(),
    /** Minimum length of the verbatim finding quote after trimming, in UTF-16 code units, when this task accepts STILL_OPERATING. */
    findingQuoteMinLength: z.int().min(1).nullish(),
    /** Ids of the completion checks this task must pass, as listed in the completion check catalog. A run's own plan lists only the checks its accepted target owes; a check that target's entity type or funding stage excludes is omitted. */
    gateId: z.array(z.string()).optional(),
    /** Typed task inputs; required inputs must be bound before it runs. */
    input: z.array(HarnessTaskSchema),
    /** Flattened event-layer action map derived from this plan's steps, parent/child branching, prerequisites, and completion gates. Exposes every available action and branch option per execution wave before full step instructions. */
    layer: z.array(HarnessTaskPlanLayerSchema).optional(),
    /** Whether a run may complete with no committed required mutation when every gateId already passes on the target, because those gates measure the required write. False means this opt-in does not apply, not that a write is always required: a requester task that ends with accepted findings, a run whose required write a root run already satisfied, and a run reporting one of noWriteOutcome also complete without committing a write. */
    noWriteCompletion: z.boolean().optional(),
    /** Outcome classes a run may report to complete with no committed required mutation; the harness checks the reported class against the run's tool stream and records it on the mutation receipt. Empty means this task accepts no such outcome. */
    noWriteOutcome: z.array(HarnessTaskNoWriteOutcomeSchema).optional(),
    /** Operation ids this task must commit and read back before a run completes, in catalog order. Empty means the task requires no specific write operation. */
    requiredMutationOperation: z.array(z.string()).optional(),
    /** Steps in run order; an empty list means this catalog task is unplanned. */
    step: z.array(HarnessTaskPlanStepSchema),
    /** Agent-task catalog key. */
    taskKey: z.string().optional(),
    /** Deduplicated prose write-guidance catalog referenced by step writeGuidanceId when compact=true; empty otherwise. */
    writeGuidanceCatalog: z.array(HarnessTaskWriteGuidanceEntrySchema).optional(),
});
