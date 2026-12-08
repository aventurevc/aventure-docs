import { z } from "zod/v4";
/**
 * Bucket computed from now() to the target date with inclusive boundaries at 0, 3, 6, 12, and 24 months
 *
 * @openapiSchema ResearchDerivedBucket
 * @contractShape research.derived-bucket
 * @contractRole canonical
 */
export declare const ResearchDerivedBucketSchema: z.ZodEnum<{
    beyondTwoYears: "beyondTwoYears";
    pastDue: "pastDue";
    sixToTwelveMonths: "sixToTwelveMonths";
    threeToSixMonths: "threeToSixMonths";
    twelveToTwentyFourMonths: "twelveToTwentyFourMonths";
    withinThreeMonths: "withinThreeMonths";
}>;
export type ResearchDerivedBucket = z.infer<typeof ResearchDerivedBucketSchema>;
