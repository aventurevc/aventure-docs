// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const BlockedEmailDomainListSchemaDefinition = z.object({
    /** Active blocked exact and suffix email domains. */
    domain: z.array(z.string()),
    /** Hostname label prefixes rejected across all TLDs. */
    prefix: z.array(z.string()),
});
/**
 * Active blocked email domains and prefix rules enforced at signup.
 *
 * @openapiSchema BlockedEmailDomainList
 * @endpoint GET /v1/auth/blocked-email-domains
 * @contractShape blocked.email-domain-list
 * @contractRole canonical
 */
export const BlockedEmailDomainListSchema = BlockedEmailDomainListSchemaDefinition;
//# sourceMappingURL=email-domain-list.js.map