import { z } from "zod/v4";
/**
 * Outcome of a resolve request.
 *
 * @openapiSchema HelpResolutionOutcome
 * @contractShape help.resolution-outcome
 * @contractRole canonical
 */
export declare const HelpResolutionOutcomeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ABSTAIN: "ABSTAIN";
    CLARIFY: "CLARIFY";
    OPERATION_ADVICE: "OPERATION_ADVICE";
    TASK_PLAN: "TASK_PLAN";
}>, z.ZodString]> & {
    enum: {
        ABSTAIN: "ABSTAIN";
        CLARIFY: "CLARIFY";
        OPERATION_ADVICE: "OPERATION_ADVICE";
        TASK_PLAN: "TASK_PLAN";
    };
};
export type HelpResolutionOutcome = z.infer<typeof HelpResolutionOutcomeSchema>;
