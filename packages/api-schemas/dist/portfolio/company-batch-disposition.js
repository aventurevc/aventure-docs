// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const PortfolioCompanyBatchDispositionSchemaKnownMembers = z.enum([
    "CREATED",
    "WOULD_CREATE",
    "MATCHED_EXISTING",
    "WOULD_UPDATE",
    "UPDATED",
    "SKIPPED_DUPLICATE",
    "INVALID",
]);
/**
 * Per-entry resolution outcome during bulk portfolio import.
 *
 * @openapiSchema PortfolioCompanyBatchDisposition
 * @contractShape portfolio.company-batch-disposition
 * @contractRole canonical
 */
export const PortfolioCompanyBatchDispositionSchema = Object.assign(z.union([PortfolioCompanyBatchDispositionSchemaKnownMembers, z.string()]), { enum: PortfolioCompanyBatchDispositionSchemaKnownMembers.enum });
