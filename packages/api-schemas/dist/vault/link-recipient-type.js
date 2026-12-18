// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultLinkRecipientTypeSchemaKnownMembers = z.enum([
    "RECORD",
    "VISITOR_GROUP",
    "EMAIL",
    "DOMAIN",
]);
/**
 * Kind of recipient a share link was made for.
 *
 * @openapiSchema VaultLinkRecipientType
 * @contractShape vault.link-recipient-type
 * @contractRole canonical
 */
export const VaultLinkRecipientTypeSchema = Object.assign(z.union([VaultLinkRecipientTypeSchemaKnownMembers, z.string()]), { enum: VaultLinkRecipientTypeSchemaKnownMembers.enum });
