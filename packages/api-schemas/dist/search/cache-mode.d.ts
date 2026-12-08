import { z } from "zod/v4";
/**
 * Search-stage cache policy: use reuses completed and in-flight work; bypass computes independently without retaining search outputs; refresh computes independently and replaces the normal cache entry. This setting does not affect cached query embeddings, which never change, or cached record data; both follow their own caching rules.
 *
 * @openapiSchema SearchCacheMode
 * @contractShape search.cache-mode
 * @contractRole canonical
 */
export declare const SearchCacheModeSchema: z.ZodEnum<{
    bypass: "bypass";
    refresh: "refresh";
    use: "use";
}>;
export type SearchCacheMode = z.infer<typeof SearchCacheModeSchema>;
