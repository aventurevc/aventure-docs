// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * Percentiles of the ownership share sold in comparable funding rounds.
 *
 * @openapiSchema ValuationStakeEvidence
 * @contractShape valuation.stake-evidence
 * @contractRole canonical
 */
export const ValuationStakeEvidenceSchema = z.object({
    stage: z.enum(["angel", "preseed", "seed", "sA", "sB", "sC", "sD", "sE", "sF+"]),
    stakeP10: z.number(),
    stakeP50: z.number(),
    stakeP90: z.number(),
});
