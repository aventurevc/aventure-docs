import { z } from "zod/v4";
/**
 * Step-specific CLI invocation, selected request media type, permitted alternative formats, and optional JSON payload template derived when step and format selection are proved; null when unproved or bare cliCommand alone applies.
 *
 * @openapiSchema HarnessTaskStepInvocation
 * @contractShape harness.task-step-invocation
 * @contractRole canonical
 */
export declare const HarnessTaskStepInvocationSchema: z.ZodObject<{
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
}, z.core.$strip>;
export interface HarnessTaskStepInvocationSchemaInput extends z.input<typeof HarnessTaskStepInvocationSchema> {
}
export type HarnessTaskStepInvocation = z.infer<typeof HarnessTaskStepInvocationSchema>;
