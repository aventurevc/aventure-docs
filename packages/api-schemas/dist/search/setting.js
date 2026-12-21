// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const SearchSettingSchemaDefinition = z.object({
    /** Thin records of each kind (companies and, independently, people) a search researches automatically at the user's own cost, from 0 through 10. For now a signed-in user's search, lookup, or profile open still researches up to five thin records of each kind when this is lower, including 0, and aVenture pays for the runs this count does not cover. Omit to retain the stored value; null resets to 5. */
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
