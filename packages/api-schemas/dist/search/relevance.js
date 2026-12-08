// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Relevance rank that ordered a search page before any sortable column.
 *
 * @openapiSchema SearchRelevance
 * @contractShape search.relevance
 * @contractRole canonical
 */
export const SearchRelevanceSchema = z.enum(["keyword", "semantic"]);
