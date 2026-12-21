// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultTableExtractionConfidenceSchemaKnownMembers = z.enum(["HIGH", "MEDIUM", "LOW"]);
/**
 * Extractor confidence rating for a candidate value.
 *
 * @openapiSchema VaultTableExtractionConfidence
 * @contractShape vault.table-extraction-confidence
 * @contractRole canonical
 */
export const VaultTableExtractionConfidenceSchema = Object.assign(z.union([VaultTableExtractionConfidenceSchemaKnownMembers, z.string()]), { enum: VaultTableExtractionConfidenceSchemaKnownMembers.enum });
