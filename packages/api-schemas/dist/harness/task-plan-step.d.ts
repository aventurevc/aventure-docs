import { z } from "zod/v4";
declare const HarnessTaskPlanStepSchemaDefinition: z.ZodObject<{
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
    mcpTool: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    step: z.ZodType<{
        childOrder?: "CHOOSE_ONE" | "IN_ORDER" | "SIDE_BY_SIDE" | null | undefined;
        condition?: string | null | undefined;
        instruction: string;
        operationId: string;
        parentStepKey?: string | null | undefined;
        planTaskKey?: string[] | undefined;
        publishesAnalysis?: boolean | undefined;
        requiresStepKey?: string[] | undefined;
        stepKey?: string | undefined;
        structuralRoleVerdictRequired?: boolean | null | undefined;
        title?: string | null | undefined;
    }, import("./task-step.ts").HarnessTaskStepSchemaInput, z.core.$ZodTypeInternals<{
        childOrder?: "CHOOSE_ONE" | "IN_ORDER" | "SIDE_BY_SIDE" | null | undefined;
        condition?: string | null | undefined;
        instruction: string;
        operationId: string;
        parentStepKey?: string | null | undefined;
        planTaskKey?: string[] | undefined;
        publishesAnalysis?: boolean | undefined;
        requiresStepKey?: string[] | undefined;
        stepKey?: string | undefined;
        structuralRoleVerdictRequired?: boolean | null | undefined;
        title?: string | null | undefined;
    }, import("./task-step.ts").HarnessTaskStepSchemaInput>>;
    title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    writeGuidance: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        body: z.ZodString;
        expectation: z.ZodString;
        method: z.ZodArray<z.ZodString>;
        override: z.ZodString;
        reject: z.ZodArray<z.ZodString>;
        typeCatalog: z.ZodString;
    }, z.core.$strip>>>;
    writeGuidanceId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type HarnessTaskPlanStepDefinition = z.infer<typeof HarnessTaskPlanStepSchemaDefinition>;
export interface HarnessTaskPlanStepSchemaInput extends z.input<typeof HarnessTaskPlanStepSchemaDefinition> {
}
/**
 * One task step with the CLI command and MCP tool that run its operation.
 *
 * @openapiSchema HarnessTaskPlanStep
 * @contractShape harness.task-plan-step
 * @contractRole canonical
 */
export declare const HarnessTaskPlanStepSchema: z.ZodType<HarnessTaskPlanStepDefinition, HarnessTaskPlanStepSchemaInput>;
export type HarnessTaskPlanStep = z.infer<typeof HarnessTaskPlanStepSchema>;
export {};
