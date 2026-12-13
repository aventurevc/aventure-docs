// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { HarnessTaskNoWriteOutcomeSchema } from "./task-no-write-outcome.js";
import { HarnessTaskPlanActionSchema } from "./task-plan-action.js";
const HarnessTaskPlanLayerSchemaDefinition = z.object({
    /** Concrete actions available at this layer. */
    action: z.array(HarnessTaskPlanActionSchema),
    /** No-write outcome classes available at this layer when applicable. */
    alternateOutcome: z.array(HarnessTaskNoWriteOutcomeSchema).optional(),
    /** Zero-based execution wave depth. */
    depth: z.int().min(0),
    /** Completion gate ids checked or settled at this layer. */
    gateId: z.array(z.string()).optional(),
    /** Stable layer key within this plan (parent step key or phase slug). */
    layerKey: z.string(),
    /** How actions inside this layer execute (IN_ORDER, SIDE_BY_SIDE, or CHOOSE_ONE). */
    mode: z.enum(["IN_ORDER", "SIDE_BY_SIDE", "CHOOSE_ONE"]),
    /** Earlier layer keys that must settle before this layer starts. */
    requiresLayerKey: z.array(z.string()).optional(),
    /** Human-readable layer title. */
    title: z.string(),
});
/**
 * One event layer (execution wave or branch group) of a task plan and every action option available at that layer.
 *
 * @openapiSchema HarnessTaskPlanLayer
 * @contractShape harness.task-plan-layer
 * @contractRole canonical
 */
export const HarnessTaskPlanLayerSchema = HarnessTaskPlanLayerSchemaDefinition;
