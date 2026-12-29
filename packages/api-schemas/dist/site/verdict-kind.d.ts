import { z } from "zod/v4";
/**
 * PARKED for a domain notice or hosting placeholder, PERSONAL for an individual's own site, or NO_ORGANIZATION for content without a named operator.
 *
 * @openapiSchema SiteVerdictKind
 * @standardProblemResponse
 * @contractShape site.verdict-kind
 * @contractRole canonical
 */
export declare const SiteVerdictKindSchema: z.ZodUnion<readonly [z.ZodEnum<{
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
export type SiteVerdictKind = z.infer<typeof SiteVerdictKindSchema>;
