import { z } from "zod/v4";
/**
 * Google's AI Overview for a web search: its generated answer and the pages it cites
 *
 * @openapiSchema SearchAiOverview
 * @contractShape search.ai-overview
 * @contractRole canonical
 */
export declare const SearchAiOverviewSchema: z.ZodObject<{
    reference: z.ZodArray<z.ZodType<{
        index: number;
        snippet?: string | null | undefined;
        source?: string | null | undefined;
        title: string;
        url: string;
    }, import("./ai-overview-reference.ts").SearchAiOverviewReferenceSchemaInput, z.core.$ZodTypeInternals<{
        index: number;
        snippet?: string | null | undefined;
        source?: string | null | undefined;
        title: string;
        url: string;
    }, import("./ai-overview-reference.ts").SearchAiOverviewReferenceSchemaInput>>>;
    text: z.ZodString;
}, z.core.$strip>;
export interface SearchAiOverviewSchemaInput extends z.input<typeof SearchAiOverviewSchema> {
}
export type SearchAiOverview = z.infer<typeof SearchAiOverviewSchema>;
