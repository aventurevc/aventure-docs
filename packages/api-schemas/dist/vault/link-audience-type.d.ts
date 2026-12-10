import { z } from "zod/v4";
/**
 * Who a direct share link admits when email access rules apply.
 *
 * @openapiSchema VaultLinkAudienceType
 * @contractShape vault.link-audience-type
 * @contractRole canonical
 */
export declare const VaultLinkAudienceTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    general: "general";
    group: "group";
    team: "team";
}>, z.ZodString]> & {
    enum: {
        general: "general";
        group: "group";
        team: "team";
    };
};
export type VaultLinkAudienceType = z.infer<typeof VaultLinkAudienceTypeSchema>;
