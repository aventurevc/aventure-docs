import { z } from "zod/v4";
/**
 * How a fundraise investor attribution row was selected for an investor view.
 *
 * @openapiSchema FundraiseInvestmentAttributionType
 * @contractShape fundraise.investment-attribution-type
 * @contractRole canonical
 */
export declare const FundraiseInvestmentAttributionTypeSchema: z.ZodUnion<readonly [z.ZodEnum<{
    direct: "direct";
    managedFund: "managedFund";
}>, z.ZodString]> & {
    enum: {
        direct: "direct";
        managedFund: "managedFund";
    };
};
export type FundraiseInvestmentAttributionType = z.infer<typeof FundraiseInvestmentAttributionTypeSchema>;
