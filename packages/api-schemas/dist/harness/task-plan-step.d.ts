import { z } from "zod/v4";
declare const HarnessTaskPlanStepSchemaDefinition: z.ZodObject<{
    cliCommand: z.ZodString;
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
