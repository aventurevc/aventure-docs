// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultLinkEmailSchema } from "./link-email.js";
const VaultLinkEmailSendOutcomeSchemaDefinition = z.object({
    /** Recorded delivery ledger rows created by this send action. */
    email: z.array(VaultLinkEmailSchema),
    enqueuedCount: z.int(),
    linkId: z.uuid(),
    skippedCount: z.int(),
});
/**
 * Queued delivery ledger entries and skip totals after scheduling share-link emails.
 *
 * @openapiSchema VaultLinkEmailSendOutcome
 * @contractShape vault.link-email-send-outcome
 * @contractRole canonical
 */
export const VaultLinkEmailSendOutcomeSchema = VaultLinkEmailSendOutcomeSchemaDefinition;
