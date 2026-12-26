import { z } from "zod/v4";
/**
 * Ready-to-read sentences about a comparison with listed companies.
 *
 * @openapiSchema ValuationComparisonStory
 * @contractShape valuation.comparison-story
 * @contractRole canonical
 */
export declare const ValuationComparisonStorySchema: z.ZodObject<{
    detail: z.ZodString;
    headline: z.ZodString;
    note: z.ZodString;
}, z.core.$strip>;
export interface ValuationComparisonStorySchemaInput extends z.input<typeof ValuationComparisonStorySchema> {
}
export type ValuationComparisonStory = z.infer<typeof ValuationComparisonStorySchema>;
