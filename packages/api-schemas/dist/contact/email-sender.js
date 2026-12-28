// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ContactEmailProviderSchema } from "./email-provider.js";
const ContactEmailSenderSchemaDefinition = z.object({
    address: z.string(),
    id: z.uuid(),
    /** True for a mailbox assigned to you by your team. */
    isHosted: z.boolean().nullish(),
    /** OAuth client category for delegated senders (APP for standard web use, AI_AGENT for MCP/CLI use); omitted for non-OAuth senders. */
    oauthClient: z.enum(["APP", "AI_AGENT"]).nullish(),
    provider: ContactEmailProviderSchema,
});
/**
 * @openapiSchema ContactEmailSender
 * @contractShape contact.email-sender
 * @contractRole canonical
 */
export const ContactEmailSenderSchema = ContactEmailSenderSchemaDefinition;
