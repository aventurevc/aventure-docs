// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * How investorName names combine: any (default) returns companies backed by any named investor; every returns companies backed by every named investor, across fundraises.
 *
 * @openapiSchema InvestorNameMatchMode
 * @contractShape investor.name-match-mode
 * @contractRole canonical
 */
export const InvestorNameMatchModeSchema = z.enum(["any", "every"]);
