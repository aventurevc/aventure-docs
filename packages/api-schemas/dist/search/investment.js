// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { ContentEmbeddingMatchSchema } from "../content/embedding-match.js";
import { EntityPersonOwnerSchema } from "../entity/person-owner.js";
import { FundraiseInvestmentEvidenceSchema } from "../fundraise/investment-evidence.js";
const SearchInvestmentSchemaDefinition = z.object({
    evidence: FundraiseInvestmentEvidenceSchema,
    investor: EntityPersonOwnerSchema,
    semanticMatch: ContentEmbeddingMatchSchema.nullish(),
});
/**
 * An investor's participation in a round, with evidence for the portfolio product or service it matched.
 *
 * @openapiSchema SearchInvestment
 * @contractShape search.investment
 * @contractRole canonical
 */
export const SearchInvestmentSchema = SearchInvestmentSchemaDefinition;
