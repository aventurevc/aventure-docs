// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ValuationStatedBasisSchemaKnownMembers = z.enum([
    "POST_MONEY",
    "PRE_MONEY",
    "ASSUMED_POST_MONEY",
]);
/**
 * Basis of a stated round valuation.
 *
 * @openapiSchema ValuationStatedBasis
 * @contractShape valuation.stated-basis
 * @contractRole canonical
 */
export const ValuationStatedBasisSchema = Object.assign(z.union([ValuationStatedBasisSchemaKnownMembers, z.string()]), { enum: ValuationStatedBasisSchemaKnownMembers.enum });
