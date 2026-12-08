import { z } from "zod/v4";
/**
 * Author of a draft section: the run's agent or its signed-in owner.
 *
 * @openapiSchema EntityAnalysisSectionOrigin
 * @contractShape entity.analysis-section-origin
 * @contractRole canonical
 */
export declare const EntityAnalysisSectionOriginSchema: z.ZodUnion<readonly [z.ZodEnum<{
    AGENT: "AGENT";
    USER: "USER";
}>, z.ZodString]> & {
    enum: {
        AGENT: "AGENT";
        USER: "USER";
    };
};
export type EntityAnalysisSectionOrigin = z.infer<typeof EntityAnalysisSectionOriginSchema>;
