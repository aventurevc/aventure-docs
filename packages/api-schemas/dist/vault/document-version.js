// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultDocumentVersionSchemaDefinition = z.object({
    acceptedAt: z.iso.datetime({ offset: true }),
    byteCount: z.number().int(),
    documentId: z.uuid(),
    id: z.uuid(),
    /** Optional display orientation override for this version */
    orientationOverride: z.enum(["portrait", "landscape"]).nullish(),
    /** Whether readers currently receive this version's preview */
    published: z.boolean(),
    /** Position in the document's history, starting at 1 */
    sequence: z.int(),
    suppliedFilename: z.string(),
    suppliedMediaType: z.string(),
});
/**
 * @openapiSchema VaultDocumentVersion
 * @contractShape vault.document-version
 * @contractRole canonical
 */
export const VaultDocumentVersionSchema = VaultDocumentVersionSchemaDefinition;
