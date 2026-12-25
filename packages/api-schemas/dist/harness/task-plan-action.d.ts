import { z } from "zod/v4";
declare const HarnessTaskPlanActionSchemaDefinition: z.ZodObject<{
    cliCommand: z.ZodString;
    cliInvocation: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        alternative: z.ZodOptional<z.ZodArray<z.ZodType<{
            bodyPath?: string[] | undefined;
            command: string;
            contentType: string;
            note?: string | null | undefined;
            requiredBodyPath?: string[] | undefined;
        }, import("./task-step-invocation-format.ts").HarnessTaskStepInvocationFormatSchemaInput, z.core.$ZodTypeInternals<{
            bodyPath?: string[] | undefined;
            command: string;
            contentType: string;
            note?: string | null | undefined;
            requiredBodyPath?: string[] | undefined;
        }, import("./task-step-invocation-format.ts").HarnessTaskStepInvocationFormatSchemaInput>>>>;
        bodyPath: z.ZodOptional<z.ZodArray<z.ZodString>>;
        command: z.ZodString;
        contentType: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        fixedBodyField: z.ZodOptional<z.ZodArray<z.ZodType<{
            path: string;
            value: string;
        }, import("./task-step-fixed-field.ts").HarnessTaskStepFixedFieldSchemaInput, z.core.$ZodTypeInternals<{
            path: string;
            value: string;
        }, import("./task-step-fixed-field.ts").HarnessTaskStepFixedFieldSchemaInput>>>>;
        jsonTemplate: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        note: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        requiredBodyPath: z.ZodOptional<z.ZodArray<z.ZodString>>;
        requiredRowPath: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>>;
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
