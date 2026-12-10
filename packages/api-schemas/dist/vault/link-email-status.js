// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const VaultLinkEmailStatusSchemaKnownMembers = z.enum([
    "QUEUED",
    "SENT",
    "BOUNCED",
    "FAILED",
    "SUPPRESSED",
]);
/**
 * Current delivery outcome for an outbound share-link email.
 *
 * @openapiSchema VaultLinkEmailStatus
 * @contractShape vault.link-email-status
 * @contractRole canonical
 */
export const VaultLinkEmailStatusSchema = Object.assign(z.union([VaultLinkEmailStatusSchemaKnownMembers, z.string()]), { enum: VaultLinkEmailStatusSchemaKnownMembers.enum });
