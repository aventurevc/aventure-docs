// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityFundraiseTransactionSchema } from "../entity/fundraise-transaction.js";
const FundraiseInvestmentEvidenceSchemaDefinition = z.object({
    /** Recorded round with investor-specific and source attribution. */
    fundraiseTransaction: EntityFundraiseTransactionSchema,
});
/**
 * A funding round, the investor's part in it, and the sources for each.
 *
 * @openapiSchema FundraiseInvestmentEvidence
 * @contractShape fundraise.investment-evidence
 * @contractRole canonical
 */
export const FundraiseInvestmentEvidenceSchema = FundraiseInvestmentEvidenceSchemaDefinition;
