import { z } from "zod/v4";
/**
 * Observed recipient status, with closed taking precedence over acquired, then public, then operating. UNKNOWN means no supported current-status bucket. Acquired and public are not dated exits; closed is not a proved investor write-off.
 *
 * @openapiSchema InvestorPortfolioOutcome
 * @contractShape investor.portfolio-outcome
 * @contractRole canonical
 */
export declare const InvestorPortfolioOutcomeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ACQUIRED: "ACQUIRED";
    CLOSED: "CLOSED";
    OPERATING: "OPERATING";
    PUBLIC: "PUBLIC";
    UNKNOWN: "UNKNOWN";
}>, z.ZodString]> & {
    enum: {
        ACQUIRED: "ACQUIRED";
        CLOSED: "CLOSED";
        OPERATING: "OPERATING";
        PUBLIC: "PUBLIC";
        UNKNOWN: "UNKNOWN";
    };
};
export type InvestorPortfolioOutcome = z.infer<typeof InvestorPortfolioOutcomeSchema>;
