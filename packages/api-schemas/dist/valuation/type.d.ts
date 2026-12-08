import { z } from "zod/v4";
/**
 * Which side of the pre/post relationship the source declared.
 *
 * @openapiSchema ValuationType
 * @contractShape valuation.type
 * @contractRole canonical
 */
export declare const ValuationTypeSchema: z.ZodEnum<{
    postMoney: "postMoney";
    preMoney: "preMoney";
    reported: "reported";
}>;
export type ValuationType = z.infer<typeof ValuationTypeSchema>;
