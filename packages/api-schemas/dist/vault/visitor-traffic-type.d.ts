import { z } from "zod/v4";
/**
 * Classification of whether a share visitor request came from a browser or bot.
 *
 * @openapiSchema VaultVisitorTrafficType
 * @contractShape vault.visitor-traffic-type
 * @contractRole canonical
 */
export declare const VaultVisitorTrafficTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    AUTOMATION: "AUTOMATION";
    BROWSER: "BROWSER";
    DECLARED_BOT: "DECLARED_BOT";
    VERIFIED_BOT: "VERIFIED_BOT";
}>, z.ZodString]> & {
    enum: {
        AUTOMATION: "AUTOMATION";
        BROWSER: "BROWSER";
        DECLARED_BOT: "DECLARED_BOT";
        VERIFIED_BOT: "VERIFIED_BOT";
    };
};
export type VaultVisitorTrafficType = z.infer<typeof VaultVisitorTrafficTypeSchema>;
