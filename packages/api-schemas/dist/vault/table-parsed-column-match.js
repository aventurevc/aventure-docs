// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultTableCellValueSchema } from "./table-cell-value.js";
const VaultTableParsedColumnMatchSchemaDefinition = z.object({
    columnKey: z.string(),
    matchedHeader: z.string(),
    normalizedCell: VaultTableCellValueSchema,
    rawValue: z.string(),
});
/**
 * @openapiSchema VaultTableParsedColumnMatch
 * @contractShape vault.table-parsed-column-match
 * @contractRole canonical
 */
export const VaultTableParsedColumnMatchSchema = VaultTableParsedColumnMatchSchemaDefinition;
