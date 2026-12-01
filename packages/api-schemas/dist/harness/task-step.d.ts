import { z } from "zod/v4";
declare const HarnessTaskStepSchemaDefinition: z.ZodObject<{
    childOrder: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        CHOOSE_ONE: "CHOOSE_ONE";
        IN_ORDER: "IN_ORDER";
        SIDE_BY_SIDE: "SIDE_BY_SIDE";
    }>>>;
    condition: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    instruction: z.ZodString;
    operationId: z.ZodString;
    parentStepKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    planTaskKey: z.ZodOptional<z.ZodArray<z.ZodString>>;
    publishesAnalysis: z.ZodOptional<z.ZodBoolean>;
    requiresStepKey: z.ZodOptional<z.ZodArray<z.ZodString>>;
    stepKey: z.ZodOptional<z.ZodString>;
    title: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type HarnessTaskStepDefinition = z.infer<typeof HarnessTaskStepSchemaDefinition>;
export interface HarnessTaskStepSchemaInput extends z.input<typeof HarnessTaskStepSchemaDefinition> {
}
/**
 * One task step: its key, instruction, operation, delegated plans, and optional structure.
 *
 * @openapiSchema HarnessTaskStep
 * @endpoint POST /v1/help
 * @usedBySchema HarnessTaskPlanStepSchema
 * @contractShape harness.task-step
 * @contractRole canonical
 */
export declare const HarnessTaskStepSchema: z.ZodType<HarnessTaskStepDefinition, HarnessTaskStepSchemaInput>;
export type HarnessTaskStep = z.infer<typeof HarnessTaskStepSchema>;
export {};
//# sourceMappingURL=task-step.d.ts.map