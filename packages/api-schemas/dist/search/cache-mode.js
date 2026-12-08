// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Search-stage cache policy: use reuses completed and in-flight work; bypass computes independently without retaining search outputs; refresh computes independently and replaces the normal cache entry. This setting does not affect cached query embeddings, which never change, or cached record data; both follow their own caching rules.
 *
 * @openapiSchema SearchCacheMode
 * @contractShape search.cache-mode
 * @contractRole canonical
 */
export const SearchCacheModeSchema = z.enum(["use", "bypass", "refresh"]);
