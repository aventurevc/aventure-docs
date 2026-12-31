// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ValuationNatureSchemaKnownMembers = z.enum(["REPORTED", "MARKET", "ESTIMATED"]);
/**
 * Whether a valuation was reported, priced by public markets, or estimated.
 *
 * @openapiSchema ValuationNature
 * @contractShape valuation.nature
 * @contractRole canonical
 */
export const ValuationNatureSchema = Object.assign(z.union([ValuationNatureSchemaKnownMembers, z.string()]), { enum: ValuationNatureSchemaKnownMembers.enum });
