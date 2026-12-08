// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PortfolioCompanyStatusSchemaKnownMembers = z.enum(["ACTIVE", "EXITED", "ARCHIVED"]);
/**
 * Lifecycle status of a managed portfolio company.
 *
 * @openapiSchema PortfolioCompanyStatus
 * @contractShape portfolio.company-status
 * @contractRole canonical
 */
export const PortfolioCompanyStatusSchema = Object.assign(z.union([PortfolioCompanyStatusSchemaKnownMembers, z.string()]), { enum: PortfolioCompanyStatusSchemaKnownMembers.enum });
