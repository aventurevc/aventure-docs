import { z } from "zod/v4";
/**
 * What a round is to the company it is listed under
 *
 * @openapiSchema FundraiseRoundKind
 * @contractShape fundraise.round-kind
 * @contractRole canonical
 */
export declare const FundraiseRoundKindSchema: z.ZodEnum<{
    Canceled: "Canceled";
    "Issuer Financing": "Issuer Financing";
    "Secondary Sale": "Secondary Sale";
    "Take Private": "Take Private";
}>;
export type FundraiseRoundKind = z.infer<typeof FundraiseRoundKindSchema>;
