// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultTableExtractionFieldSchema } from "./table-extraction-field.js";
const VaultTableExtractionDraftSchemaDefinition = z.object({
    field: z.array(VaultTableExtractionFieldSchema),
    filename: z.string(),
    reportingCurrency: z.string().nullish(),
    tableId: z.uuid(),
});
/**
 * @openapiSchema VaultTableExtractionDraft
 * @contractShape vault.table-extraction-draft
 * @contractRole canonical
 */
export const VaultTableExtractionDraftSchema = VaultTableExtractionDraftSchemaDefinition;
