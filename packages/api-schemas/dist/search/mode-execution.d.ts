import { z } from "zod/v4";
declare const SearchModeExecutionSchemaDefinition: z.ZodObject<{
    modeRequested: z.ZodUnion<readonly [z.ZodEnum<{
        auto: "auto";
        exact: "exact";
        hybrid: "hybrid";
        keyword: "keyword";
        natural: "natural";
        semantic: "semantic";
    }>, z.ZodString]> & {
        enum: {
            auto: "auto";
            exact: "exact";
            hybrid: "hybrid";
            keyword: "keyword";
            natural: "natural";
            semantic: "semantic";
        };
    };
    modeUsed: z.ZodUnion<readonly [z.ZodEnum<{
        auto: "auto";
        exact: "exact";
        hybrid: "hybrid";
        keyword: "keyword";
        natural: "natural";
        semantic: "semantic";
    }>, z.ZodString]> & {
        enum: {
            auto: "auto";
            exact: "exact";
            hybrid: "hybrid";
            keyword: "keyword";
            natural: "natural";
            semantic: "semantic";
        };
    };
}, z.core.$strip>;
type SearchModeExecutionDefinition = z.infer<typeof SearchModeExecutionSchemaDefinition>;
export interface SearchModeExecutionSchemaInput extends z.input<typeof SearchModeExecutionSchemaDefinition> {
}
/**
 * Search method the caller asked for and the method the server actually ran.
 *
 * @openapiSchema SearchModeExecution
 * @contractShape search.mode-execution
 * @contractRole canonical
 */
export declare const SearchModeExecutionSchema: z.ZodType<SearchModeExecutionDefinition, SearchModeExecutionSchemaInput>;
export type SearchModeExecution = z.infer<typeof SearchModeExecutionSchema>;
export {};
