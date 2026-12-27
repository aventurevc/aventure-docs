import { z } from "zod/v4";
/**
 * STATED for reported revenue; ESTIMATED for a published or calculated estimate.
 *
 * @openapiSchema ValuationRevenueKind
 * @contractShape valuation.revenue-kind
 * @contractRole canonical
 */
export declare const ValuationRevenueKindSchema: z.ZodEnum<{
    ESTIMATED: "ESTIMATED";
    STATED: "STATED";
}>;
export type ValuationRevenueKind = z.infer<typeof ValuationRevenueKindSchema>;
