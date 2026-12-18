// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { VaultLinkRecipientTypeSchema } from "./link-recipient-type.js";
const VaultLinkRecipientSchemaDefinition = z.object({
    /** Lowercase email domain without a leading @; required for DOMAIN and omitted otherwise. */
    domain: z.string().max(253).nullish(),
    /** Lowercase address; required for EMAIL and omitted otherwise. */
    email: z.string().max(320).nullish(),
    /** Research record UUID; required for RECORD and omitted otherwise. */
    entityId: z.uuid().nullish(),
    /** Optional display name; allowed only with EMAIL. */
    name: z.string().max(200).nullish(),
    recipientType: VaultLinkRecipientTypeSchema,
    /** Workspace visitor group UUID; required for VISITOR_GROUP and omitted otherwise. */
    visitorGroupId: z.uuid().nullish(),
});
/**
 * One party a share link was made for. Attribution only; never grants or denies access.
 *
 * @openapiSchema VaultLinkRecipient
 * @contractShape vault.link-recipient
 * @contractRole canonical
 */
export const VaultLinkRecipientSchema = VaultLinkRecipientSchemaDefinition;
