import { z } from "zod/v4";
declare const StageFrequencySchemaDefinition: z.ZodObject<{
    count: z.ZodInt;
    stage: z.ZodString;
}, z.core.$strip>;
type StageFrequencyDefinition = z.infer<typeof StageFrequencySchemaDefinition>;
export interface StageFrequencySchemaInput extends z.input<typeof StageFrequencySchemaDefinition> {
}
/**
 * Equity stage computed from each round's calculatedRoundLabel, with how many deals reached it, most frequent first.
 *
 * @openapiSchema StageFrequency
 * @contractShape stage.frequency
 * @contractRole canonical
 */
export declare const StageFrequencySchema: z.ZodType<StageFrequencyDefinition, StageFrequencySchemaInput>;
export type StageFrequency = z.infer<typeof StageFrequencySchema>;
export {};
