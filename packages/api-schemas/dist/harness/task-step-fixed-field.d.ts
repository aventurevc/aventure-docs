import { z } from "zod/v4";
declare const HarnessTaskStepFixedFieldSchemaDefinition: z.ZodObject<{
    path: z.ZodString;
    value: z.ZodString;
}, z.core.$strip>;
type HarnessTaskStepFixedFieldDefinition = z.infer<typeof HarnessTaskStepFixedFieldSchemaDefinition>;
export interface HarnessTaskStepFixedFieldSchemaInput extends z.input<typeof HarnessTaskStepFixedFieldSchemaDefinition> {
}
/**
 * One fixed JSON field value required by a pinned conditional plan-body step.
 *
 * @openapiSchema HarnessTaskStepFixedField
 * @contractShape harness.task-step-fixed-field
 * @contractRole canonical
 */
export declare const HarnessTaskStepFixedFieldSchema: z.ZodType<HarnessTaskStepFixedFieldDefinition, HarnessTaskStepFixedFieldSchemaInput>;
export type HarnessTaskStepFixedField = z.infer<typeof HarnessTaskStepFixedFieldSchema>;
export {};
