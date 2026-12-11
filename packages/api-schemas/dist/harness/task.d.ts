import { z } from "zod/v4";
/**
 * One typed task input, required unless explicitly marked optional.
 *
 * @openapiSchema HarnessTaskInput
 * @contractShape harness.task
 * @contractRole canonical
 */
export declare const HarnessTaskSchema: z.ZodObject<{
    allowedValue: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodString;
    key: z.ZodString;
    required: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    type: z.ZodUnion<readonly [z.ZodEnum<{
        ENTITY: "ENTITY";
        FACT: "FACT";
        NEWS: "NEWS";
        TEXT: "TEXT";
        WRITER_BRIEF: "WRITER_BRIEF";
    }>, z.ZodString]> & {
        enum: {
            ENTITY: "ENTITY";
            FACT: "FACT";
            NEWS: "NEWS";
            TEXT: "TEXT";
            WRITER_BRIEF: "WRITER_BRIEF";
        };
    };
}, z.core.$strip>;
export interface HarnessTaskSchemaInput extends z.input<typeof HarnessTaskSchema> {
}
export type HarnessTask = z.infer<typeof HarnessTaskSchema>;
