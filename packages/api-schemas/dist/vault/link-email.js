// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultLinkEmailStatusSchema } from "./link-email-status.js";
import { VaultLinkEmailTypeSchema } from "./link-email-type.js";
const VaultLinkEmailSchemaDefinition = z.object({
    bouncedAt: z.iso.datetime({ offset: true }).nullish(),
    createdAt: z.iso.datetime({ offset: true }),
    customMessage: z.string().nullish(),
    deliveryStatus: VaultLinkEmailStatusSchema,
    emailType: VaultLinkEmailTypeSchema,
    errorMessage: z.string().nullish(),
    fileRequestId: z.uuid().nullish(),
    fileRequestRecipientId: z.uuid().nullish(),
    id: z.uuid(),
    linkId: z.uuid(),
    recipientEmail: z.string(),
    recipientName: z.string().nullish(),
    sentAt: z.iso.datetime({ offset: true }).nullish(),
    sentByUserId: z.uuid().nullish(),
    /** Subject line. A link a member sent from their own mailbox shows "Sent from a personal mailbox" here, because its subject and text stay private to that member. */
    subject: z.string(),
    vaultId: z.uuid(),
});
/**
 * Recorded outbound email dispatch and delivery state for a Vault share link.
 *
 * @openapiSchema VaultLinkEmail
 * @contractShape vault.link-email
 * @contractRole canonical
 */
export const VaultLinkEmailSchema = VaultLinkEmailSchemaDefinition;
