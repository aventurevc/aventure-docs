// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultTableExtractionConfidenceSchema } from "./table-extraction-confidence.js";
const VaultTableExtractionFieldSchemaDefinition = z.object({
    columnKey: z.string(),
    confidence: VaultTableExtractionConfidenceSchema,
    sourceExcerpt: z.string().nullish(),
    specialOption: z.string().nullish(),
    value: z.string().nullish(),
});
/**
 * @openapiSchema VaultTableExtractionField
 * @contractShape vault.table-extraction-field
 * @contractRole canonical
 */
export const VaultTableExtractionFieldSchema = VaultTableExtractionFieldSchemaDefinition;
