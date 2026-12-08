// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
import { EntityTagSchema } from "../entity/tag.js";
const InvestorPortfolioSectorSchemaDefinition = z.object({
    industry: EntityTagSchema,
    recipientCount: z.int(),
});
/**
 * One exclusive primary editorial industry group.
 *
 * @openapiSchema InvestorPortfolioSector
 * @contractShape investor.portfolio-sector
 * @contractRole canonical
 */
export const InvestorPortfolioSectorSchema = InvestorPortfolioSectorSchemaDefinition;
