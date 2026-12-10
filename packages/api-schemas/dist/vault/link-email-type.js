// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultLinkEmailTypeSchemaKnownMembers = z.enum(["INVITE", "REMINDER", "SHARE"]);
/**
 * Category of outbound email dispatched for a share link.
 *
 * @openapiSchema VaultLinkEmailType
 * @contractShape vault.link-email-type
 * @contractRole canonical
 */
export const VaultLinkEmailTypeSchema = Object.assign(z.union([VaultLinkEmailTypeSchemaKnownMembers, z.string()]), { enum: VaultLinkEmailTypeSchemaKnownMembers.enum });
