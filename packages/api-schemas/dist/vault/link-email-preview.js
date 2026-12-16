// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultLinkEmailPreviewTargetSchema } from "./link-email-preview-target.js";
const VaultLinkEmailPreviewSchemaDefinition = z.object({
    bodyPreview: z.string(),
    deliverableCount: z.int(),
    linkId: z.uuid(),
    /** Opaque invitation revision for confirmation. If absent, the sender cannot confirm a preview-bound send. */
    previewRevision: z.string().nullish(),
    shareUrl: z.string(),
    skippedCount: z.int(),
    subject: z.string(),
    /** Per-recipient deliverability classification. */
    target: z.array(VaultLinkEmailPreviewTargetSchema),
});
/**
 * Rendered email subject, plain-text body, share URL, and recipient delivery checks.
 *
 * @openapiSchema VaultLinkEmailPreview
 * @contractShape vault.link-email-preview
 * @contractRole canonical
 */
export const VaultLinkEmailPreviewSchema = VaultLinkEmailPreviewSchemaDefinition;
