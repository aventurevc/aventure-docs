import { z } from "zod/v4";
declare const VaultLinkRecipientSchemaDefinition: z.ZodObject<{
    domain: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    email: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    entityId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
    name: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    recipientType: z.ZodUnion<readonly [z.ZodEnum<{
        DOMAIN: "DOMAIN";
        EMAIL: "EMAIL";
        RECORD: "RECORD";
        VISITOR_GROUP: "VISITOR_GROUP";
    }>, z.ZodString]> & {
        enum: {
            DOMAIN: "DOMAIN";
            EMAIL: "EMAIL";
            RECORD: "RECORD";
            VISITOR_GROUP: "VISITOR_GROUP";
        };
    };
    visitorGroupId: z.ZodOptional<z.ZodNullable<z.ZodUUID>>;
}, z.core.$strip>;
type VaultLinkRecipientDefinition = z.infer<typeof VaultLinkRecipientSchemaDefinition>;
export interface VaultLinkRecipientSchemaInput extends z.input<typeof VaultLinkRecipientSchemaDefinition> {
}
/**
 * One party a share link was made for. Attribution only; never grants or denies access.
 *
 * @openapiSchema VaultLinkRecipient
 * @contractShape vault.link-recipient
 * @contractRole canonical
 */
export declare const VaultLinkRecipientSchema: z.ZodType<VaultLinkRecipientDefinition, VaultLinkRecipientSchemaInput>;
export type VaultLinkRecipient = z.infer<typeof VaultLinkRecipientSchema>;
export {};
