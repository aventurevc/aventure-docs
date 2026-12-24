import { z } from "zod/v4";
/**
 * What a value on the timeline comes from.
 *
 * @openapiSchema ValuationHistoryPointKind
 * @contractShape valuation.history-point-kind
 * @contractRole canonical
 */
export declare const ValuationHistoryPointKindSchema: z.ZodUnion<readonly [z.ZodEnum<{
    ESTIMATED: "ESTIMATED";
    LISTED: "LISTED";
    MARKET: "MARKET";
    STATED: "STATED";
}>, z.ZodString]> & {
    enum: {
        ESTIMATED: "ESTIMATED";
        LISTED: "LISTED";
        MARKET: "MARKET";
        STATED: "STATED";
    };
};
export type ValuationHistoryPointKind = z.infer<typeof ValuationHistoryPointKindSchema>;
