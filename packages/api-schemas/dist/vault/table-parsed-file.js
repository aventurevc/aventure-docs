// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultTableCellValueSchema } from "./table-cell-value.js";
import { VaultTableParsedChunkSchema } from "./table-parsed-chunk.js";
import { VaultTableParsedColumnMatchSchema } from "./table-parsed-column-match.js";
import { VaultTableParsedSheetSchema } from "./table-parsed-sheet.js";
const VaultTableParsedFileSchemaDefinition = z.object({
    filename: z.string(),
    match: z.array(VaultTableParsedColumnMatchSchema),
    mediaType: z.string(),
    proposedValue: z.record(z.string(), VaultTableCellValueSchema),
    reportingCurrency: z.string().nullish(),
    sheet: z.array(VaultTableParsedSheetSchema),
    tableId: z.uuid().nullish(),
    textChunk: z.array(VaultTableParsedChunkSchema),
    unmatchedColumnKey: z.array(z.string()),
});
/**
 * @openapiSchema VaultTableParsedFile
 * @contractShape vault.table-parsed-file
 * @contractRole canonical
 */
export const VaultTableParsedFileSchema = VaultTableParsedFileSchemaDefinition;
