import { z } from "zod/v4";
/**
 * A stated post-money valuation used to establish the company's valuation path.
 *
 * @openapiSchema ValuationPathAnchor
 * @contractShape valuation.path-anchor
 * @contractRole canonical
 */
export declare const ValuationPathAnchorSchema: z.ZodObject<{
    date: z.ZodString;
    fundraiseTransactionId: z.ZodUUID;
    postMoneyUsd: z.ZodNumber;
}, z.core.$strip>;
export interface ValuationPathAnchorSchemaInput extends z.input<typeof ValuationPathAnchorSchema> {
}
export type ValuationPathAnchor = z.infer<typeof ValuationPathAnchorSchema>;
