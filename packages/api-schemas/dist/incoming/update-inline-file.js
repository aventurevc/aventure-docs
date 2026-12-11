// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const IncomingUpdateInlineFileSchemaDefinition = z.object({
    /** Standard base64 of the file bytes, without a data: prefix. */
    contentBase64: z.string().max(2796204),
    /** File name with its extension; the extension selects the file type. */
    filename: z.string().max(255),
    /** Optional declared media type; it must agree with the file name. */
    mediaType: z.string().max(255).nullish(),
});
/**
 * @openapiSchema IncomingUpdateInlineFile
 * @contractShape incoming.update-inline-file
 * @contractRole canonical
 */
export const IncomingUpdateInlineFileSchema = IncomingUpdateInlineFileSchemaDefinition;
