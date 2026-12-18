import { z } from "zod/v4";
/**
 * Kind of recipient a share link was made for.
 *
 * @openapiSchema VaultLinkRecipientType
 * @contractShape vault.link-recipient-type
 * @contractRole canonical
 */
export declare const VaultLinkRecipientTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
export type VaultLinkRecipientType = z.infer<typeof VaultLinkRecipientTypeSchema>;
