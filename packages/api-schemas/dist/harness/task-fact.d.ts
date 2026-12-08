import { z } from "zod/v4";
/**
 * One source-bound fact the requester asks the task run to research.
 *
 * @openapiSchema HarnessTaskFact
 * @contractShape harness.task-fact
 * @contractRole canonical
 */
export declare const HarnessTaskFactSchema: z.ZodObject<{
    eventDate: z.ZodOptional<z.ZodNullable<z.ZodISODate>>;
    sourceUrl: z.ZodString;
    statement: z.ZodString;
}, z.core.$strip>;
export interface HarnessTaskFactSchemaInput extends z.input<typeof HarnessTaskFactSchema> {
}
export type HarnessTaskFact = z.infer<typeof HarnessTaskFactSchema>;
