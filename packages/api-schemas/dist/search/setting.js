// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const SearchSettingSchemaDefinition = z.object({
    /** A search can use your plan's included research to start research on this many thin companies and, separately, as many thin people (0 through 10). Once your included research runs out, aVenture pays for up to five of each kind. Automatic research never adds a charge. The total per kind is at most five or your setting, whichever is higher. Omit to keep the saved value; null resets it to 5. */
    autoEnrichNewOnSearch: z.int().min(0).max(10).nullish(),
    /** Saved preference for optional synchronous LinkedIn capture and re-import refresh for people and companies, used when a lookup omits refreshLinkedin. False does not disable identification, mandatory supplied-profile adoption, basic URL or image filing, or independent research. Omit to retain the stored value; null resets to true. */
    refreshLinkedin: z.boolean().nullish(),
});
/**
 * Search settings for the authenticated user
 *
 * @openapiSchema SearchSetting
 * @contractShape search.setting
 * @contractRole canonical
 */
export const SearchSettingSchema = SearchSettingSchemaDefinition;
