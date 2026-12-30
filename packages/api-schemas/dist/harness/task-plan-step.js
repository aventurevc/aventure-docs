// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { HarnessTaskStepInvocationSchema } from "./task-step-invocation.js";
import { HarnessTaskStepSchema } from "./task-step.js";
import { HarnessTaskWriteGuidanceSchema } from "./task-write-guidance.js";
const HarnessTaskPlanStepSchemaDefinition = z.object({
    /** CLI command path that runs the step's operation; the caller supplies required flags. */
    cliCommand: z.string(),
    /** Step-specific CLI invocation and permitted request formats derived when step selection and format selection are proved for this task; null when unproved or bare cliCommand alone applies. */
    cliInvocation: HarnessTaskStepInvocationSchema.nullish(),
    /** MCP tool that runs the step's operation; null for CLI-only operations. Supply arguments matching the tool's schema. */
    mcpTool: z.string().nullish(),
    /** The stored step. */
    step: HarnessTaskStepSchema,
    /** Display title supplied by the stored step. */
    title: z.string().nullish(),
    /** What the server expects of the prose this step writes, derived from the operation's judged prose type when the plan is read; null when the step writes no judged prose. */
    writeGuidance: HarnessTaskWriteGuidanceSchema.nullish(),
    /** Identifier of the entry in writeGuidanceCatalog supplying this step's prose write guidance when compact=true; null when inline or no write guidance applies. */
    writeGuidanceId: z.string().nullish(),
});
/**
 * One task step with the CLI command and MCP tool that run its operation.
 *
 * @openapiSchema HarnessTaskPlanStep
 * @contractShape harness.task-plan-step
 * @contractRole canonical
 */
export const HarnessTaskPlanStepSchema = HarnessTaskPlanStepSchemaDefinition;
