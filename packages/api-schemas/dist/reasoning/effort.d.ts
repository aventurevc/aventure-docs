import { z } from "zod/v4";
/**
 * Reasoning effort level, lowest to highest: `none`, `minimal`, `low`, `medium`, `high`, `xhigh`, `max`. A model receives the nearest level it supports.
 *
 * @openapiSchema ReasoningEffort
 * @contractShape reasoning.effort
 * @contractRole canonical
 */
export declare const ReasoningEffortSchema: z.ZodUnion<readonly [z.ZodEnum<{
    high: "high";
    low: "low";
    max: "max";
    medium: "medium";
    minimal: "minimal";
    none: "none";
    xhigh: "xhigh";
}>, z.ZodString]> & {
    enum: {
        high: "high";
        low: "low";
        max: "max";
        medium: "medium";
        minimal: "minimal";
        none: "none";
        xhigh: "xhigh";
    };
};
export type ReasoningEffort = z.infer<typeof ReasoningEffortSchema>;
