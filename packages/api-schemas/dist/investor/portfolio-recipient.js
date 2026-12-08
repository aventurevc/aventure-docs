// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntitySchema } from "../entity/entity.js";
import { EntityFundingDetailSchema } from "../entity/funding-detail.js";
const InvestorPortfolioRecipientSchemaDefinition = z.object({
    entity: EntitySchema,
    funding: EntityFundingDetailSchema,
});
/**
 * A portfolio recipient and the funding aVenture has recorded for it.
 *
 * @openapiSchema InvestorPortfolioRecipient
 * @contractShape investor.portfolio-recipient
 * @contractRole canonical
 */
export const InvestorPortfolioRecipientSchema = InvestorPortfolioRecipientSchemaDefinition;
