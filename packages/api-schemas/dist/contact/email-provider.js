// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ContactEmailProviderSchemaKnownMembers = z.enum(["GMAIL", "MICROSOFT", "SMTP", "RESEND"]);
/**
 * The kind of account a sender sends from. GMAIL and MICROSOFT connect through the provider's own sign-in, and SMTP connects any other mail server with its password. RESEND is not generally available.
 *
 * @openapiSchema ContactEmailProvider
 * @contractShape contact.email-provider
 * @contractRole canonical
 */
export const ContactEmailProviderSchema = Object.assign(z.union([ContactEmailProviderSchemaKnownMembers, z.string()]), { enum: ContactEmailProviderSchemaKnownMembers.enum });
