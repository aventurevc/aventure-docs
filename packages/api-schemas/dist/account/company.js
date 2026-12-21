// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const AccountCompanySchemaDefinition = z.object({
    domain: z.string().nullish(),
    entityId: z.uuid().nullish(),
    logoPath: z.string().nullish(),
    name: z.string().nullish(),
    publicPath: z.string().nullish(),
});
/**
 * @openapiSchema AccountCompany
 * @contractShape account.company
 * @contractRole canonical
 */
export const AccountCompanySchema = AccountCompanySchemaDefinition;
