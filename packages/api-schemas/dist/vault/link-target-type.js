// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultLinkTargetTypeSchemaKnownMembers = z.enum([
    "document",
    "room",
    "folder",
    "request",
    "request_recipient",
]);
/**
 * Kind of Vault asset a direct share link opens.
 *
 * @openapiSchema VaultLinkTargetType
 * @contractShape vault.link-target-type
 * @contractRole canonical
 */
export const VaultLinkTargetTypeSchema = Object.assign(z.union([VaultLinkTargetTypeSchemaKnownMembers, z.string()]), { enum: VaultLinkTargetTypeSchemaKnownMembers.enum });
