// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultTableCellValueSchema } from "./table-cell-value.js";
import { VaultTableEntrySourceSchema } from "./table-entry-source.js";
const VaultTableEntryMutationSchemaDefinition = z.object({
    /** Create only if this company and period have no entry in the table. A duplicate returns 409. Omit expectedRevision when creating this way. */
    createOnly: z.boolean().optional(),
    /** For an edit, send the original entry ID with expectedRevision. A deleted or replaced entry returns 409. Omit when createOnly is true. */
    expectedEntryId: z.uuid().nullish(),
    expectedRevision: z.int().nullish(),
    periodEnd: z.iso.date().nullish(),
    periodKey: z.string().max(64),
    periodStart: z.iso.date().nullish(),
    portfolioCompanyId: z.uuid(),
    reportingCurrency: z
        .string()
        .regex(/^[A-Z]{3}$/)
        .nullish(),
    sourceType: VaultTableEntrySourceSchema.optional(),
    value: z.record(z.string(), VaultTableCellValueSchema),
});
/**
 * @openapiSchema VaultTableEntryMutation
 * @contractShape vault.table-entry-mutation
 * @contractRole canonical
 */
export const VaultTableEntryMutationSchema = VaultTableEntryMutationSchemaDefinition;
