import { z } from "zod/v4";
declare const BlockedEmailDomainListSchemaDefinition: z.ZodObject<{
    domain: z.ZodArray<z.ZodString>;
    prefix: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
type BlockedEmailDomainListDefinition = z.infer<typeof BlockedEmailDomainListSchemaDefinition>;
export interface BlockedEmailDomainListSchemaInput extends z.input<typeof BlockedEmailDomainListSchemaDefinition> {
}
/**
 * Active blocked email domains and prefix rules enforced at signup.
 *
 * @openapiSchema BlockedEmailDomainList
 * @endpoint GET /v1/auth/blocked-email-domains
 * @contractShape blocked.email-domain-list
 * @contractRole canonical
 */
export declare const BlockedEmailDomainListSchema: z.ZodType<BlockedEmailDomainListDefinition, BlockedEmailDomainListSchemaInput>;
export type BlockedEmailDomainList = z.infer<typeof BlockedEmailDomainListSchema>;
export {};
//# sourceMappingURL=email-domain-list.d.ts.map