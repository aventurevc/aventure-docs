// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
/**
 * What a round is to the company it is listed under
 *
 * @openapiSchema FundraiseRoundKind
 * @contractShape fundraise.round-kind
 * @contractRole canonical
 */
export const FundraiseRoundKindSchema = z.enum([
    "Issuer Financing",
    "Secondary Sale",
    "Take Private",
    "Canceled",
]);
