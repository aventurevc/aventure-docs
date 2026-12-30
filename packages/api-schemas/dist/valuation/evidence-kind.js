// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ValuationEvidenceKindSchemaKnownMembers = z.enum(["STAKE_FOR_STAGE", "COMPANY_PATH"]);
/**
 * Model method that produced a piece of valuation evidence.
 *
 * @openapiSchema ValuationEvidenceKind
 * @contractShape valuation.evidence-kind
 * @contractRole canonical
 */
export const ValuationEvidenceKindSchema = Object.assign(z.union([ValuationEvidenceKindSchemaKnownMembers, z.string()]), { enum: ValuationEvidenceKindSchemaKnownMembers.enum });
