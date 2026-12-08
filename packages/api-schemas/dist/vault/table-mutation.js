// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultTableColumnInputSchema } from "./table-column-input.js";
const VaultTableMutationSchemaDefinition = z.object({
    column: z.array(VaultTableColumnInputSchema).nullish(),
    defaultCurrency: z
        .string()
        .regex(/^[A-Z]{3}$/)
        .nullish(),
    description: z.string().max(4000).nullish(),
    expectedRevision: z.int().nullish(),
    name: z.string().max(200).nullish(),
    roomId: z.uuid().nullish(),
});
/**
 * @openapiSchema VaultTableMutation
 * @endpoint PATCH /v1/tables/{tableId}
 * @contractShape vault.table-mutation
 * @contractRole canonical
 */
export const VaultTableMutationSchema = VaultTableMutationSchemaDefinition;
//# sourceMappingURL=table-mutation.js.map