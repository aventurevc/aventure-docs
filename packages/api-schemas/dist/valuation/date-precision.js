// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ValuationDatePrecisionSchemaKnownMembers = z.enum(["DAY", "MONTH", "YEAR"]);
/**
 * Calendar precision of a round's date.
 *
 * @openapiSchema ValuationDatePrecision
 * @contractShape valuation.date-precision
 * @contractRole canonical
 */
export const ValuationDatePrecisionSchema = Object.assign(z.union([ValuationDatePrecisionSchemaKnownMembers, z.string()]), { enum: ValuationDatePrecisionSchemaKnownMembers.enum });
