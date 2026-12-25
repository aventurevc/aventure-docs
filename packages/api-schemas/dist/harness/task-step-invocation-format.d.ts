import { z } from "zod/v4";
declare const HarnessTaskStepInvocationFormatSchemaDefinition: z.ZodObject<{
    bodyPath: z.ZodOptional<z.ZodArray<z.ZodString>>;
    command: z.ZodString;
    contentType: z.ZodString;
    note: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    requiredBodyPath: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
type HarnessTaskStepInvocationFormatDefinition = z.infer<typeof HarnessTaskStepInvocationFormatSchemaDefinition>;
export interface HarnessTaskStepInvocationFormatSchemaInput extends z.input<typeof HarnessTaskStepInvocationFormatSchemaDefinition> {
}
/**
 * One permitted request-format variant and its admitted body paths for a proved step.
 *
 * @openapiSchema HarnessTaskStepInvocationFormat
 * @contractShape harness.task-step-invocation-format
 * @contractRole canonical
 */
export declare const HarnessTaskStepInvocationFormatSchema: z.ZodType<HarnessTaskStepInvocationFormatDefinition, HarnessTaskStepInvocationFormatSchemaInput>;
export type HarnessTaskStepInvocationFormat = z.infer<typeof HarnessTaskStepInvocationFormatSchema>;
export {};
