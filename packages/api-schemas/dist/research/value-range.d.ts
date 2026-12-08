import { z } from "zod/v4";
/**
 * @openapiSchema ResearchValueRange
 * @contractShape research.value-range
 * @contractRole canonical
 */
export declare const ResearchValueRangeSchema: z.ZodObject<{
    max: z.ZodNumber;
    min: z.ZodNumber;
}, z.core.$strip>;
export interface ResearchValueRangeSchemaInput extends z.input<typeof ResearchValueRangeSchema> {
}
export type ResearchValueRange = z.infer<typeof ResearchValueRangeSchema>;
