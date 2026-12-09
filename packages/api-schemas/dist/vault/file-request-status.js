// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultFileRequestStatusSchemaKnownMembers = z.enum(["ACTIVE", "CLOSED", "REVOKED"]);
/**
 * Lifecycle state of a private workspace file request
 *
 * @openapiSchema VaultFileRequestStatus
 * @contractShape vault.file-request-status
 * @contractRole canonical
 */
export const VaultFileRequestStatusSchema = Object.assign(z.union([VaultFileRequestStatusSchemaKnownMembers, z.string()]), { enum: VaultFileRequestStatusSchemaKnownMembers.enum });
