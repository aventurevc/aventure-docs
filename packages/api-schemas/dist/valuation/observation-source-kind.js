// LLM AGENTS MAY NOT EDIT THIS FILE UNDER ANY CIRCUMSTANCES. DO NOT EDIT - generated from Kotlin data classes via OpenAPI. Edit the backend owner and run: make docs-openapi && make docs-zod
import { z } from "zod/v4";
const ValuationObservationSourceKindSchemaKnownMembers = z.enum([
    "FUNDRAISE_ROUND",
    "RESEARCH_DETAIL",
    "STOCK_MARKET",
    "IPO_PROSPECTUS",
    "MODEL_STAKE_FOR_STAGE",
    "MODEL_COMPANY_PATH",
    "MODEL_SAFE_CAP",
    "MODEL_PUBLIC_COMP",
]);
/**
 * Producer or model that supplied a valuation observation.
 *
 * @openapiSchema ValuationObservationSourceKind
 * @contractShape valuation.observation-source-kind
 * @contractRole canonical
 */
export const ValuationObservationSourceKindSchema = Object.assign(z.union([ValuationObservationSourceKindSchemaKnownMembers, z.string()]), { enum: ValuationObservationSourceKindSchemaKnownMembers.enum });
