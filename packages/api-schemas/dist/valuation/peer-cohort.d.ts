import { z } from "zod/v4";
/**
 * @openapiSchema ValuationPeerCohort
 * @contractShape valuation.peer-cohort
 * @contractRole canonical
 */
export declare const ValuationPeerCohortSchema: z.ZodUnion<readonly [z.ZodEnum<{
    COMPARABLE_PEER: "COMPARABLE_PEER";
    INDUSTRY: "INDUSTRY";
}>, z.ZodString]> & {
    enum: {
        COMPARABLE_PEER: "COMPARABLE_PEER";
        INDUSTRY: "INDUSTRY";
    };
};
export type ValuationPeerCohort = z.infer<typeof ValuationPeerCohortSchema>;
