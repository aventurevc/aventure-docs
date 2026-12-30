import { z } from "zod/v4";
declare const HarnessTaskWriteGuidanceEntrySchemaDefinition: z.ZodObject<{
    id: z.ZodString;
    writeGuidance: z.ZodObject<{
        body: z.ZodString;
        expectation: z.ZodString;
        method: z.ZodArray<z.ZodString>;
        override: z.ZodString;
        reject: z.ZodArray<z.ZodString>;
        typeCatalog: z.ZodString;
    }, z.core.$strip>;
}, z.core.$strip>;
type HarnessTaskWriteGuidanceEntryDefinition = z.infer<typeof HarnessTaskWriteGuidanceEntrySchemaDefinition>;
export interface HarnessTaskWriteGuidanceEntrySchemaInput extends z.input<typeof HarnessTaskWriteGuidanceEntrySchemaDefinition> {
}
/**
 * Shared prose write-guidance definition referenced by id from compact plan steps.
 *
 * @openapiSchema HarnessTaskWriteGuidanceEntry
 * @contractShape harness.task-write-guidance-entry
 * @contractRole canonical
 */
export declare const HarnessTaskWriteGuidanceEntrySchema: z.ZodType<HarnessTaskWriteGuidanceEntryDefinition, HarnessTaskWriteGuidanceEntrySchemaInput>;
export type HarnessTaskWriteGuidanceEntry = z.infer<typeof HarnessTaskWriteGuidanceEntrySchema>;
export {};
