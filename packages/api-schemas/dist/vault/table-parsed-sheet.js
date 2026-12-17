// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultTableParsedSheetSchemaDefinition = z.object({
    header: z.array(z.string()),
    name: z.string(),
    row: z.array(z.array(z.string())),
    truncated: z.boolean(),
});
/**
 * @openapiSchema VaultTableParsedSheet
 * @contractShape vault.table-parsed-sheet
 * @contractRole canonical
 */
export const VaultTableParsedSheetSchema = VaultTableParsedSheetSchemaDefinition;
