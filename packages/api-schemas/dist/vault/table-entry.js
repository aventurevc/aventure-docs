// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultTableCellValueSchema } from "./table-cell-value.js";
import { VaultTableEntrySourceSchema } from "./table-entry-source.js";
const VaultTableEntrySchemaDefinition = z.object({
    createdAt: z.iso.datetime({ offset: true }),
    fileRequestId: z.uuid().nullish(),
    id: z.uuid(),
    periodEnd: z.iso.date().nullish(),
    periodKey: z.string(),
    periodStart: z.iso.date().nullish(),
    portfolioCompanyId: z.uuid(),
    portfolioCompanyName: z.string(),
    portfolioCompanyWebsite: z.string().nullish(),
    recipientId: z.uuid().nullish(),
    reportingCurrency: z.string().nullish(),
    revision: z.int(),
    sourceType: VaultTableEntrySourceSchema,
    tableId: z.uuid(),
    teamId: z.uuid(),
    updatedAt: z.iso.datetime({ offset: true }),
    value: z.record(z.string(), VaultTableCellValueSchema),
});
/**
 * @openapiSchema VaultTableEntry
 * @endpoint GET /v1/tables/{tableId}/entries
 * @endpoint PUT /v1/tables/{tableId}/entries
 * @contractShape vault.table-entry
 * @contractRole canonical
 */
export const VaultTableEntrySchema = VaultTableEntrySchemaDefinition;
//# sourceMappingURL=table-entry.js.map