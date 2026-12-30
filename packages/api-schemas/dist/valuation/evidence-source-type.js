// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ValuationEvidenceSourceTypeSchemaKnownMembers = z.enum([
    "STAKE_FOR_STAGE",
    "COMPANY_PATH",
    "STATUTORY_ALLOTMENT",
    "FUND_MARK",
    "MODELED_FUNDAMENTAL",
    "CONVERTIBLE_CAP",
    "ACCELERATOR_TERMS",
]);
/**
 * Extensible evidence source contributing to a valuation band.
 *
 * @openapiSchema ValuationEvidenceSourceType
 * @contractShape valuation.evidence-source-type
 * @contractRole canonical
 */
export const ValuationEvidenceSourceTypeSchema = Object.assign(z.union([ValuationEvidenceSourceTypeSchemaKnownMembers, z.string()]), { enum: ValuationEvidenceSourceTypeSchemaKnownMembers.enum });
