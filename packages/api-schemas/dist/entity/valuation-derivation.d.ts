import { z } from "zod/v4";
/**
 * How the point's valuationPostMoney and valuationPreMoney were obtained.
 *
 * @openapiSchema EntityValuationDerivation
 * @contractShape entity.valuation-derivation
 * @contractRole canonical
 */
export declare const EntityValuationDerivationSchema: z.ZodUnion<readonly [z.ZodEnum<{
    derivedFromPostMinusRaised: "derivedFromPostMinusRaised";
    derivedFromPreAndRaised: "derivedFromPreAndRaised";
    reportedAssumedPost: "reportedAssumedPost";
    stored: "stored";
}>, z.ZodString]> & {
    enum: {
        derivedFromPostMinusRaised: "derivedFromPostMinusRaised";
        derivedFromPreAndRaised: "derivedFromPreAndRaised";
        reportedAssumedPost: "reportedAssumedPost";
        stored: "stored";
    };
};
export type EntityValuationDerivation = z.infer<typeof EntityValuationDerivationSchema>;
