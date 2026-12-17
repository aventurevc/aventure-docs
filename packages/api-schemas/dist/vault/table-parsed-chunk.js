// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultTableParsedChunkSchemaDefinition = z.object({
    content: z.string(),
    pageNumber: z.int(),
    sectionLabel: z.string().nullish(),
});
/**
 * @openapiSchema VaultTableParsedChunk
 * @contractShape vault.table-parsed-chunk
 * @contractRole canonical
 */
export const VaultTableParsedChunkSchema = VaultTableParsedChunkSchemaDefinition;
