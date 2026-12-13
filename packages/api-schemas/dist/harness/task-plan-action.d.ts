import { z } from "zod/v4";
declare const HarnessTaskPlanActionSchemaDefinition: z.ZodObject<{
    cliCommand: z.ZodString;
    condition: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    intent: z.ZodString;
    label: z.ZodString;
    mcpTool: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    required: z.ZodOptional<z.ZodBoolean>;
    stepKey: z.ZodString;
}, z.core.$strip>;
type HarnessTaskPlanActionDefinition = z.infer<typeof HarnessTaskPlanActionSchemaDefinition>;
export interface HarnessTaskPlanActionSchemaInput extends z.input<typeof HarnessTaskPlanActionSchemaDefinition> {
}
/**
 * One concrete command or branch option available inside a plan layer.
 *
 * @openapiSchema HarnessTaskPlanAction
 * @contractShape harness.task-plan-action
 * @contractRole canonical
 */
export declare const HarnessTaskPlanActionSchema: z.ZodType<HarnessTaskPlanActionDefinition, HarnessTaskPlanActionSchemaInput>;
export type HarnessTaskPlanAction = z.infer<typeof HarnessTaskPlanActionSchema>;
export {};
