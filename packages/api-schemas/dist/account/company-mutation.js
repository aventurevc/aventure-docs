// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const AccountCompanyMutationSchemaDefinition = z.object({
    entityId: z.uuid(),
    website: z.string().max(2048),
});
/**
 * @openapiSchema AccountCompanyMutation
 * @contractShape account.company-mutation
 * @contractRole canonical
 */
export const AccountCompanyMutationSchema = AccountCompanyMutationSchemaDefinition;
