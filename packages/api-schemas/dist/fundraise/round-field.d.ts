import { z } from "zod/v4";
/**
 * A funding round field a write asserted that its cited source did not support.
 *
 * @openapiSchema FundraiseRoundField
 * @contractShape fundraise.round-field
 * @contractRole canonical
 */
export declare const FundraiseRoundFieldSchema: z.ZodUnion<readonly [z.ZodEnum<{
    amountRaised: "amountRaised";
    currency: "currency";
    dateAnnounced: "dateAnnounced";
    dateFundingComplete: "dateFundingComplete";
    dateInvestorExit: "dateInvestorExit";
    financialInstrumentType: "financialInstrumentType";
    investorCount: "investorCount";
    round: "round";
    roundType: "roundType";
    status: "status";
    valuationPostMoney: "valuationPostMoney";
    valuationPreMoney: "valuationPreMoney";
}>, z.ZodString]> & {
    enum: {
        amountRaised: "amountRaised";
        currency: "currency";
        dateAnnounced: "dateAnnounced";
        dateFundingComplete: "dateFundingComplete";
        dateInvestorExit: "dateInvestorExit";
        financialInstrumentType: "financialInstrumentType";
        investorCount: "investorCount";
        round: "round";
        roundType: "roundType";
        status: "status";
        valuationPostMoney: "valuationPostMoney";
        valuationPreMoney: "valuationPreMoney";
    };
};
export type FundraiseRoundField = z.infer<typeof FundraiseRoundFieldSchema>;
