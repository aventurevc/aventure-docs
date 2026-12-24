// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ValuationHistoryLinkMethodSchemaKnownMembers = z.enum(["STEADY_GROWTH"]);
/**
 * How the values between two points are filled in.
 *
 * @openapiSchema ValuationHistoryLinkMethod
 * @contractShape valuation.history-link-method
 * @contractRole canonical
 */
export const ValuationHistoryLinkMethodSchema = Object.assign(z.union([ValuationHistoryLinkMethodSchemaKnownMembers, z.string()]), { enum: ValuationHistoryLinkMethodSchemaKnownMembers.enum });
