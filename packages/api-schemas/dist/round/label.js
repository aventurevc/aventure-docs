// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { FundraiseRoundLabelSchema } from "../fundraise/round-label.js";
/**
 * Round participation label - shared by entity and person investor participation
 *
 * @openapiSchema RoundLabel
 * @contractShape round.label
 * @contractRole canonical
 */
export const RoundLabelSchema = z.object({
    round: FundraiseRoundLabelSchema,
});
