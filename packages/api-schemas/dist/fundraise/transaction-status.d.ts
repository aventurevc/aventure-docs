import { z } from "zod/v4";
/**
 * Fundraise transaction status label
 *
 * @openapiSchema FundraiseTransactionStatus
 * @contractShape fundraise.transaction-status
 * @contractRole canonical
 */
export declare const FundraiseTransactionStatusSchema: z.ZodUnion<readonly [z.ZodEnum<{
    Active: "Active";
    Announced: "Announced";
    "Announced; subject to approvals and closing conditions": "Announced; subject to approvals and closing conditions";
    Canceled: "Canceled";
    Closed: "Closed";
    Completed: "Completed";
    "In Progress": "In Progress";
    Open: "Open";
}>, z.ZodString]> & {
    enum: {
        Active: "Active";
        Announced: "Announced";
        "Announced; subject to approvals and closing conditions": "Announced; subject to approvals and closing conditions";
        Canceled: "Canceled";
        Closed: "Closed";
        Completed: "Completed";
        "In Progress": "In Progress";
        Open: "Open";
    };
};
export type FundraiseTransactionStatus = z.infer<typeof FundraiseTransactionStatusSchema>;
