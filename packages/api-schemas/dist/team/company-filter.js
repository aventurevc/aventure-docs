// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const TeamCompanyFilterSchemaDefinition = z.object({
    /** Bare work email hosts such as acme.com, 1 to 25 per request */
    emailDomain: z.array(z.string().max(253)).min(1).max(25),
});
/**
 * Work email hosts to read the published company of, in one stored-records read
 *
 * @openapiSchema TeamCompanyFilter
 * @contractShape team.company-filter
 * @contractRole canonical
 */
export const TeamCompanyFilterSchema = TeamCompanyFilterSchemaDefinition;
