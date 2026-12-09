import { z } from "zod/v4";
/**
 * Primary workflow that a team uses its workspace for.
 *
 * @openapiSchema TeamEngagementWorkflow
 * @contractShape team.engagement-workflow
 * @contractRole canonical
 */
export declare const TeamEngagementWorkflowSchema: z.ZodUnion<readonly [z.ZodEnum<{
    COLLECT_DOCUMENTS: "COLLECT_DOCUMENTS";
    COLLECT_FINANCIALS: "COLLECT_FINANCIALS";
    COLLECT_PERFORMANCE_METRICS: "COLLECT_PERFORMANCE_METRICS";
    EXECUTE_CONTRACTS: "EXECUTE_CONTRACTS";
    OTHER: "OTHER";
    SHARE_FINANCIALS: "SHARE_FINANCIALS";
    SHARE_PERFORMANCE_METRICS: "SHARE_PERFORMANCE_METRICS";
}>, z.ZodString]> & {
    enum: {
        COLLECT_DOCUMENTS: "COLLECT_DOCUMENTS";
        COLLECT_FINANCIALS: "COLLECT_FINANCIALS";
        COLLECT_PERFORMANCE_METRICS: "COLLECT_PERFORMANCE_METRICS";
        EXECUTE_CONTRACTS: "EXECUTE_CONTRACTS";
        OTHER: "OTHER";
        SHARE_FINANCIALS: "SHARE_FINANCIALS";
        SHARE_PERFORMANCE_METRICS: "SHARE_PERFORMANCE_METRICS";
    };
};
export type TeamEngagementWorkflow = z.infer<typeof TeamEngagementWorkflowSchema>;
