// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { IncomingUpdateInlineFileSchema } from "../incoming/update-inline-file.js";
const VaultTableParseSchemaDefinition = z.object({
    /** Existing request attachment UUID to read and parse. */
    attachmentId: z.uuid().nullish(),
    /** Existing authorized Vault document UUID to read and parse. */
    documentId: z.uuid().nullish(),
    /** Small inline base64-encoded file to parse directly without multipart upload. */
    inlineFile: IncomingUpdateInlineFileSchema.nullish(),
});
/**
 * @openapiSchema VaultTableParseInput
 * @contractShape vault.table-parse
 * @contractRole canonical
 */
export const VaultTableParseSchema = VaultTableParseSchemaDefinition;
