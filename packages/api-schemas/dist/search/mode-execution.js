// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { SearchModeSchema } from "./mode.js";
const SearchModeExecutionSchemaDefinition = z.object({
    /** Search mode requested by the caller. */
    modeRequested: SearchModeSchema,
    /** Search method the server actually ran. */
    modeUsed: SearchModeSchema,
});
/**
 * Search method the caller asked for and the method the server actually ran.
 *
 * @openapiSchema SearchModeExecution
 * @contractShape search.mode-execution
 * @contractRole canonical
 */
export const SearchModeExecutionSchema = SearchModeExecutionSchemaDefinition;
