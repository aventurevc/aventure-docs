import { z } from "zod/v4";
/**
 * How unsuccessful research ended: PARTIAL (some of it finished) or BLOCKED
 *
 * @openapiSchema HarnessResearchOutcome
 * @contractShape harness.research-outcome
 * @contractRole canonical
 */
export declare const HarnessResearchOutcomeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    BLOCKED: "BLOCKED";
    PARTIAL: "PARTIAL";
}>, z.ZodString]> & {
    enum: {
        BLOCKED: "BLOCKED";
        PARTIAL: "PARTIAL";
    };
};
export type HarnessResearchOutcome = z.infer<typeof HarnessResearchOutcomeSchema>;
