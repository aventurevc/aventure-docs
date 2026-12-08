import { z } from "zod/v4";
/**
 * How investorName names combine: any (default) returns companies backed by any named investor; every returns companies backed by every named investor, across fundraises.
 *
 * @openapiSchema InvestorNameMatchMode
 * @contractShape investor.name-match-mode
 * @contractRole canonical
 */
export declare const InvestorNameMatchModeSchema: z.ZodEnum<{
    any: "any";
    every: "every";
}>;
export type InvestorNameMatchMode = z.infer<typeof InvestorNameMatchModeSchema>;
