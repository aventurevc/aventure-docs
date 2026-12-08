// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * How a fundraise investor attribution row was selected for an investor view.
 *
 * @openapiSchema FundraiseInvestmentAttributionType
 * @contractShape fundraise.investment-attribution-type
 * @contractRole canonical
 */
export const FundraiseInvestmentAttributionTypeSchema = z.enum(["direct", "managedFund"]);
