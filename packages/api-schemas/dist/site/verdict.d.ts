import { z } from "zod/v4";
/**
 * A saved observation of what a public homepage presents, not evidence of who owns the address.
 *
 * @openapiSchema SiteVerdict
 * @standardProblemResponse
 * @contractShape site.verdict
 * @contractRole canonical
 */
export declare const SiteVerdictSchema: z.ZodObject<{
    kind: z.ZodUnion<readonly [z.ZodEnum<{
        NO_ORGANIZATION: "NO_ORGANIZATION";
        PARKED: "PARKED";
        PERSONAL: "PERSONAL";
    }>, z.ZodString]> & {
        enum: {
            NO_ORGANIZATION: "NO_ORGANIZATION";
            PARKED: "PARKED";
            PERSONAL: "PERSONAL";
        };
    };
}, z.core.$strip>;
export interface SiteVerdictSchemaInput extends z.input<typeof SiteVerdictSchema> {
}
export type SiteVerdict = z.infer<typeof SiteVerdictSchema>;
