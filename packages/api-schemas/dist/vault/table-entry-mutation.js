// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultTableCellValueSchema } from "./table-cell-value.js";
import { VaultTableEntrySourceSchema } from "./table-entry-source.js";
const VaultTableEntryMutationSchemaDefinition = z.object({
    expectedRevision: z.int().nullish(),
    periodEnd: z.iso.date().nullish(),
    periodKey: z.string().max(64),
    periodStart: z.iso.date().nullish(),
    portfolioCompanyId: z.uuid(),
    reportingCurrency: z
        .string()
        .regex(/^[A-Z]{3}$/)
        .nullish(),
    sourceType: VaultTableEntrySourceSchema,
    value: z.record(z.string(), VaultTableCellValueSchema),
});
/**
 * @openapiSchema VaultTableEntryMutation
 * @endpoint PUT /v1/tables/{tableId}/entries
 * @contractShape vault.table-entry-mutation
 * @contractRole canonical
 */
export const VaultTableEntryMutationSchema = VaultTableEntryMutationSchemaDefinition;
//# sourceMappingURL=table-entry-mutation.js.map