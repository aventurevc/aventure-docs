import { z } from "zod/v4";
/**
 * How the values between two points are filled in.
 *
 * @openapiSchema ValuationHistoryLinkMethod
 * @contractShape valuation.history-link-method
 * @contractRole canonical
 */
export declare const ValuationHistoryLinkMethodSchema: z.ZodUnion<readonly [z.ZodEnum<{
    STEADY_GROWTH: "STEADY_GROWTH";
}>, z.ZodString]> & {
    enum: {
        STEADY_GROWTH: "STEADY_GROWTH";
    };
};
export type ValuationHistoryLinkMethod = z.infer<typeof ValuationHistoryLinkMethodSchema>;
