// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultTableEntrySourceSchemaKnownMembers = z.enum(["MANUAL", "PORTAL", "API", "IMPORT"]);
/**
 * Origin channel that wrote this table entry.
 *
 * @openapiSchema VaultTableEntrySource
 * @endpoint GET /v1/tables/{tableId}/entries
 * @endpoint PUT /v1/tables/{tableId}/entries
 * @usedBySchema VaultTableEntryMutationSchema
 * @usedBySchema VaultTableEntrySchema
 * @contractShape vault.table-entry-source
 * @contractRole canonical
 */
export const VaultTableEntrySourceSchema = Object.assign(z.union([VaultTableEntrySourceSchemaKnownMembers, z.string()]), { enum: VaultTableEntrySourceSchemaKnownMembers.enum });
//# sourceMappingURL=table-entry-source.js.map