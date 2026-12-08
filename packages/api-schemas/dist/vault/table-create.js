// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultTableColumnInputSchema } from "./table-column-input.js";
const VaultTableCreateSchemaDefinition = z.object({
    column: z.array(VaultTableColumnInputSchema),
    /** Stable UUID idempotency key for retry-safe creation */
    creationKey: z.uuid().nullish(),
    defaultCurrency: z
        .string()
        .regex(/^[A-Z]{3}$/)
        .nullish(),
    description: z.string().max(4000).nullish(),
    name: z.string().max(200),
    roomId: z.uuid().nullish(),
});
/**
 * @openapiSchema VaultTableCreate
 * @endpoint POST /v1/teams/{teamId}/tables
 * @contractShape vault.table-create
 * @contractRole canonical
 */
export const VaultTableCreateSchema = VaultTableCreateSchemaDefinition;
//# sourceMappingURL=table-create.js.map