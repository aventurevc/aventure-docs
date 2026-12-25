// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { HarnessTaskStepInvocationSchema } from "./task-step-invocation.js";
const HarnessTaskPlanActionSchemaDefinition = z.object({
    /** CLI command path that runs this action. */
    cliCommand: z.string(),
    /** Step-specific CLI invocation and permitted request formats when step selection and format selection are proved for this task; null when unproved or bare cliCommand alone applies. */
    cliInvocation: HarnessTaskStepInvocationSchema.nullish(),
    /** Plain-language branch condition when this action is conditional. */
    condition: z.string().nullish(),
    /** Lowercase operation intent (read, lookup, search, write, delete, status). */
    intent: z.string(),
    /** Short one-line action label derived from the step. */
    label: z.string(),
    /** MCP tool that runs this action; null for CLI-only operations. */
    mcpTool: z.string().nullish(),
    /** True for unconditional non-lens actions outside CHOOSE_ONE branches. */
    required: z.boolean().optional(),
    /** Key of the backing plan step. */
    stepKey: z.string(),
});
/**
 * One concrete command or branch option available inside a plan layer.
 *
 * @openapiSchema HarnessTaskPlanAction
 * @contractShape harness.task-plan-action
 * @contractRole canonical
 */
export const HarnessTaskPlanActionSchema = HarnessTaskPlanActionSchemaDefinition;
