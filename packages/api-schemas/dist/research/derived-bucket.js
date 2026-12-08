// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Bucket computed from now() to the target date with inclusive boundaries at 0, 3, 6, 12, and 24 months
 *
 * @openapiSchema ResearchDerivedBucket
 * @contractShape research.derived-bucket
 * @contractRole canonical
 */
export const ResearchDerivedBucketSchema = z.enum([
    "pastDue",
    "withinThreeMonths",
    "threeToSixMonths",
    "sixToTwelveMonths",
    "twelveToTwentyFourMonths",
    "beyondTwoYears",
]);
