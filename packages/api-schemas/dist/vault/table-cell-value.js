// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultTableCellValueSchemaDefinition = z.object({
    /** Selected special option key when non-numeric special status applies */
    specialOption: z.string().max(64).nullish(),
    /** Scalar value serialized as string (number, ISO date, boolean, or text) */
    value: z.string().max(4000).nullish(),
});
/**
 * @openapiSchema VaultTableCellValue
 * @contractShape vault.table-cell-value
 * @contractRole canonical
 */
export const VaultTableCellValueSchema = VaultTableCellValueSchemaDefinition;
