import { z } from "zod/v4";
declare const SearchSchemaDefinition: z.ZodObject<{
    allowSuspectedShellStrip: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    bypassCache: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    cacheKey: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    cacheMode: z.ZodOptional<z.ZodDefault<z.ZodEnum<{
        bypass: "bypass";
        refresh: "refresh";
        use: "use";
    }>>>;
    cacheSource: z.ZodOptional<z.ZodDefault<z.ZodEnum<{
        ANY: "ANY";
        PROVIDER: "PROVIDER";
    }>>>;
    deep: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    deferredAiOverview: z.ZodOptional<z.ZodDefault<z.ZodBoolean>>;
    freshness: z.ZodOptional<z.ZodDefault<z.ZodEnum<{
        auto: "auto";
        cached: "cached";
    }>>>;
    language: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    maxStalenessSeconds: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    provider: z.ZodOptional<z.ZodNullable<z.ZodUnion<readonly [z.ZodEnum<{
        BRIGHT_DATA: "BRIGHT_DATA";
        CLORO: "CLORO";
        EXA: "EXA";
        EXA_DEEP: "EXA_DEEP";
        GOOGLE_GROUNDING: "GOOGLE_GROUNDING";
        OXYLABS: "OXYLABS";
        PARALLEL: "PARALLEL";
        SERPAPI: "SERPAPI";
    }>, z.ZodString]> & {
        enum: {
            BRIGHT_DATA: "BRIGHT_DATA";
            CLORO: "CLORO";
            EXA: "EXA";
            EXA_DEEP: "EXA_DEEP";
            GOOGLE_GROUNDING: "GOOGLE_GROUNDING";
            OXYLABS: "OXYLABS";
            PARALLEL: "PARALLEL";
            SERPAPI: "SERPAPI";
        };
    }>>;
    recency: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        DAY: "DAY";
        MONTH: "MONTH";
        WEEK: "WEEK";
        YEAR: "YEAR";
    }>>>;
    region: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    resultLimit: z.ZodOptional<z.ZodNullable<z.ZodInt>>;
    retrievedFor: z.ZodOptional<z.ZodNullable<z.ZodObject<{
        entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
        personId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    }, z.core.$strip>>>;
    search: z.ZodString;
    source: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
type SearchDefinition = z.infer<typeof SearchSchemaDefinition>;
export interface SearchSchemaInput extends z.input<typeof SearchSchemaDefinition> {
}
/**
 * Live web search request with cache controls
 *
 * @openapiSchema Search
 * @contractShape search.search
 * @contractRole canonical
 */
export declare const SearchSchema: z.ZodType<SearchDefinition, SearchSchemaInput>;
export type Search = z.infer<typeof SearchSchema>;
export {};
