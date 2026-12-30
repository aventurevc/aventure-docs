// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ValuationAmountBasisSchemaKnownMembers = z.enum(["PRIMARY", "ANNOUNCED"]);
/**
 * Whether a round's amount reflects primary proceeds or the announced total.
 *
 * @openapiSchema ValuationAmountBasis
 * @contractShape valuation.amount-basis
 * @contractRole canonical
 */
export const ValuationAmountBasisSchema = Object.assign(z.union([ValuationAmountBasisSchemaKnownMembers, z.string()]), { enum: ValuationAmountBasisSchemaKnownMembers.enum });
