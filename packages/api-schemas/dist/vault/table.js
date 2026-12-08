// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultTableColumnSchema } from "./table-column.js";
const VaultTableSchemaDefinition = z.object({
    column: z.array(VaultTableColumnSchema),
    createdAt: z.iso.datetime({ offset: true }),
    defaultCurrency: z.string().nullish(),
    description: z.string().nullish(),
    id: z.uuid(),
    name: z.string(),
    revision: z.int(),
    roomId: z.uuid().nullish(),
    teamId: z.uuid(),
    updatedAt: z.iso.datetime({ offset: true }),
});
/**
 * @openapiSchema VaultTable
 * @endpoint GET /v1/tables/{tableId}
 * @endpoint GET /v1/teams/{teamId}/tables
 * @endpoint POST /v1/teams/{teamId}/tables
 * @endpoint PATCH /v1/tables/{tableId}
 * @contractShape vault.table
 * @contractRole canonical
 */
export const VaultTableSchema = VaultTableSchemaDefinition;
//# sourceMappingURL=table.js.map