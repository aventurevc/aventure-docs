import { z } from "zod/v4";
/**
 * How the company's latest stated post-money valuation compares with its peers.
 *
 * @openapiSchema ValuationPublicComparison
 * @contractShape valuation.public-comparison
 * @contractRole canonical
 */
export declare const ValuationPublicComparisonSchema: z.ZodObject<{
    date: z.ZodString;
    postMoneyUsd: z.ZodNumber;
    shareOfPeerBelowPct: z.ZodNumber;
    valueToRevenue: z.ZodNumber;
}, z.core.$strip>;
export interface ValuationPublicComparisonSchemaInput extends z.input<typeof ValuationPublicComparisonSchema> {
}
export type ValuationPublicComparison = z.infer<typeof ValuationPublicComparisonSchema>;
