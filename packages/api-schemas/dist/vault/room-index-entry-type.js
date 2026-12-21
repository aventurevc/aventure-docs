// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultRoomIndexEntryTypeSchemaKnownMembers = z.enum(["FOLDER", "DOCUMENT"]);
/**
 * Whether an entry in a Data Room index export is a folder or a document item.
 *
 * @openapiSchema VaultRoomIndexEntryType
 * @contractShape vault.room-index-entry-type
 * @contractRole canonical
 */
export const VaultRoomIndexEntryTypeSchema = Object.assign(z.union([VaultRoomIndexEntryTypeSchemaKnownMembers, z.string()]), { enum: VaultRoomIndexEntryTypeSchemaKnownMembers.enum });
