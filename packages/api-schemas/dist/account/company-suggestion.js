// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const AccountCompanySuggestionSchemaDefinition = z.object({
    /** The verified email domain that matched the company's website host */
    domain: z.string().optional(),
    name: z.string(),
    publicPath: z.string(),
});
/**
 * @openapiSchema AccountCompanySuggestion
 * @contractShape account.company-suggestion
 * @contractRole canonical
 */
export const AccountCompanySuggestionSchema = AccountCompanySuggestionSchemaDefinition;
