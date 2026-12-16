import { z } from "zod/v4";
/**
 * Kind of Vault asset a direct share link opens.
 *
 * @openapiSchema VaultLinkTargetType
 * @contractShape vault.link-target-type
 * @contractRole canonical
 */
export declare const VaultLinkTargetTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    document: "document";
    folder: "folder";
    request: "request";
    request_recipient: "request_recipient";
    room: "room";
}>, z.ZodString]> & {
    enum: {
        document: "document";
        folder: "folder";
        request: "request";
        request_recipient: "request_recipient";
        room: "room";
    };
};
export type VaultLinkTargetType = z.infer<typeof VaultLinkTargetTypeSchema>;
