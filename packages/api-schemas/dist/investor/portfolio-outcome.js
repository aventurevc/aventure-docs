// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const InvestorPortfolioOutcomeSchemaKnownMembers = z.enum([
    "OPERATING",
    "ACQUIRED",
    "CLOSED",
    "PUBLIC",
    "UNKNOWN",
]);
/**
 * Observed recipient status, with closed taking precedence over acquired, then public, then operating. UNKNOWN means no supported current-status bucket. Acquired and public are not dated exits; closed is not a proved investor write-off.
 *
 * @openapiSchema InvestorPortfolioOutcome
 * @contractShape investor.portfolio-outcome
 * @contractRole canonical
 */
export const InvestorPortfolioOutcomeSchema = Object.assign(z.union([InvestorPortfolioOutcomeSchemaKnownMembers, z.string()]), { enum: InvestorPortfolioOutcomeSchemaKnownMembers.enum });
